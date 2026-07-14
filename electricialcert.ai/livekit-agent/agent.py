"""
ElectricalCertAI Voice Agent
Dual-mode voice assistant for:
1. Certificate Mode: Fill in electrical certificate fields via voice
2. Knowledge Mode: Answer BS7671 regulation questions

Based on LiveKit Agents SDK with function calling pattern.
Integrates with backend AI agents for enhanced knowledge and compliance.
"""

import json
import logging
import os
import aiohttp
from dataclasses import dataclass, field
from typing import Annotated, Optional, Dict, Any, List

from dotenv import load_dotenv
from pydantic import Field

from livekit import rtc
from livekit.agents import JobContext, JobRequest, WorkerOptions, cli
from livekit.agents.llm import function_tool
from livekit.agents.voice import Agent, AgentSession, RunContext
from livekit.agents.voice.room_io import RoomInputOptions
from livekit.plugins import deepgram, openai

logger = logging.getLogger("electricalcert-voice-agent")
logger.setLevel(logging.INFO)

load_dotenv()

# Backend API configuration
BACKEND_API_URL = os.getenv("BACKEND_API_URL", "http://localhost:3001/api/v1")


async def call_backend_agent(endpoint: str, data: dict, auth_token: Optional[str] = None) -> dict:
    """Make HTTP call to backend agent API"""
    headers = {"Content-Type": "application/json"}
    if auth_token:
        headers["Authorization"] = f"Bearer {auth_token}"

    try:
        async with aiohttp.ClientSession() as session:
            async with session.post(
                f"{BACKEND_API_URL}{endpoint}",
                json=data,
                headers=headers,
                timeout=aiohttp.ClientTimeout(total=10)
            ) as response:
                if response.status == 200:
                    return await response.json()
                else:
                    logger.error(f"Backend API error: {response.status}")
                    return {"success": False, "error": {"message": f"API error: {response.status}"}}
    except Exception as e:
        logger.error(f"Failed to call backend agent: {e}")
        return {"success": False, "error": {"message": str(e)}}


# BS7671 Knowledge Base for common queries
BS7671_KNOWLEDGE = {
    "max_zs_32a_type_b": {
        "value": "1.37",
        "unit": "ohms",
        "regulation": "BS 7671 Table 41.3",
        "description": "Maximum Zs for 32A Type B MCB at 0.4s disconnection time"
    },
    "max_zs_20a_type_b": {
        "value": "2.19",
        "unit": "ohms",
        "regulation": "BS 7671 Table 41.3",
        "description": "Maximum Zs for 20A Type B MCB at 0.4s disconnection time"
    },
    "max_zs_16a_type_b": {
        "value": "2.73",
        "unit": "ohms",
        "regulation": "BS 7671 Table 41.3",
        "description": "Maximum Zs for 16A Type B MCB at 0.4s disconnection time"
    },
    "max_zs_6a_type_b": {
        "value": "7.28",
        "unit": "ohms",
        "regulation": "BS 7671 Table 41.3",
        "description": "Maximum Zs for 6A Type B MCB at 0.4s disconnection time"
    },
    "rcd_bathroom": {
        "value": "30mA",
        "trip_time": "40ms",
        "regulation": "BS 7671 Regulation 701.411.3.3",
        "description": "RCD protection required for all circuits in bathrooms"
    },
    "rcd_outdoor": {
        "value": "30mA",
        "regulation": "BS 7671 Regulation 411.3.3",
        "description": "RCD protection required for socket-outlets rated up to 32A for outdoor use"
    },
    "insulation_resistance_min": {
        "value": "1.0",
        "unit": "megohms",
        "regulation": "BS 7671 Table 64.3",
        "description": "Minimum insulation resistance for circuits up to 500V"
    },
}


@dataclass
class CircuitData:
    """Data for a single circuit on a distribution board"""
    position: Optional[int] = None
    designation: Optional[str] = None
    wiring_type: Optional[str] = None
    reference_method: Optional[str] = None
    conductor_csa_live: Optional[str] = None
    conductor_csa_cpc: Optional[str] = None
    overcurrent_device: Optional[str] = None
    rating_amps: Optional[int] = None
    rcd_type: Optional[str] = None
    rcd_rating: Optional[int] = None
    r1_r2: Optional[str] = None
    r2: Optional[str] = None
    zs: Optional[str] = None
    insulation_live_earth: Optional[str] = None
    insulation_live_live: Optional[str] = None
    polarity_ok: bool = True
    rcd_trip_time: Optional[str] = None
    comments: Optional[str] = None


@dataclass
class BoardData:
    """Data for a distribution board"""
    db_name: Optional[str] = None
    supplied_from: Optional[str] = None
    location: Optional[str] = None
    no_of_ways: Optional[int] = None
    no_of_phases: int = 1
    zdb: Optional[str] = None
    rcd_time: Optional[str] = None
    spd_type: Optional[str] = None
    circuits: Dict[int, CircuitData] = field(default_factory=dict)


@dataclass
class CertificateData:
    """All certificate field data"""
    client_name: Optional[str] = None
    client_address: Optional[str] = None
    client_postcode: Optional[str] = None
    installation_address: Optional[str] = None
    supply_type: Optional[str] = None
    nominal_voltage: Optional[str] = None
    prospective_fault_current: Optional[str] = None
    external_loop_impedance_ze: Optional[str] = None
    contractor_name: Optional[str] = None
    contractor_registration_body: Optional[str] = None
    contractor_registration_no: Optional[str] = None
    engineer_name: Optional[str] = None
    boards: Dict[str, BoardData] = field(default_factory=dict)
    current_board: Optional[str] = None
    current_circuit: Optional[int] = None


@dataclass
class UserData:
    """Session state for the voice agent"""
    ctx: Optional[JobContext] = None
    mode: str = "certificate"
    certificate_id: Optional[str] = None
    certificate_type: Optional[str] = None
    certificate: CertificateData = field(default_factory=CertificateData)
    pending_updates: List[Dict[str, Any]] = field(default_factory=list)
    auth_token: Optional[str] = None  # JWT token for backend API calls
    tenant_id: Optional[str] = None
    user_id: Optional[str] = None


RunContext_T = RunContext[UserData]


async def send_to_frontend(userdata: UserData, update_type: str = "field_update"):
    """Send updates to the frontend via LiveKit data channel"""
    if not userdata.ctx:
        return

    payload_data = {
        "type": update_type,
        "mode": userdata.mode,
        "certificate_id": userdata.certificate_id,
    }

    if update_type == "field_update":
        payload_data["updates"] = userdata.pending_updates
        userdata.pending_updates = []
    elif update_type == "mode_change":
        payload_data["new_mode"] = userdata.mode

    payload = json.dumps(payload_data).encode("utf-8")
    await userdata.ctx.room.local_participant.publish_data(payload, reliable=True)


def queue_field_update(userdata: UserData, field_path: str, value: Any, section: Optional[str] = None):
    """Queue a field update to be sent to frontend"""
    userdata.pending_updates.append({
        "field": field_path,
        "value": value,
        "section": section,
        "board": userdata.certificate.current_board,
        "circuit": userdata.certificate.current_circuit,
    })


class ElectricalCertAgent(Agent):
    """Voice agent for electrical certificate completion"""

    def __init__(self) -> None:
        super().__init__(
            instructions=self._get_instructions()
        )

    def _get_instructions(self) -> str:
        return """You are Sparky, an AI assistant helping UK electricians complete BS7671 electrical installation certificates.

You have TWO modes:
1. CERTIFICATE MODE (default): Help fill in certificate fields via voice commands
2. KNOWLEDGE MODE: Answer questions about BS7671 regulations

CERTIFICATE MODE COMMANDS:
- Listen for patterns like "Circuit 1 R1+R2 0.25" or "Ze 0.35"
- Confirm each value after recording it
- For circuits, use format: "Circuit [number] [field] [value]"

KNOWLEDGE MODE COMMANDS:
- Activated when user says "knowledge mode" or "ask a question"
- Return to certificate mode with "certificate mode"

COMPLIANCE FEATURES:
- "Check compliance" or "validate certificate" - Run full BS7671 compliance check
- "Suggest observations" - Get AI-suggested observations based on test results
- Automatic warnings when values exceed BS7671 limits

CRITICAL RULES:
- Keep responses short and conversational
- Confirm values clearly (e.g., "R1+R2 for circuit 1 recorded as 0.25 ohms")
- Always specify units when confirming readings
- For Zs values, validate against maximum allowed
- Offer to run compliance checks when major sections are complete

COMMON FIELD PATTERNS:
- "Ze [value]" - External earth fault loop impedance
- "Circuit [n] Zs [value]" - Earth fault loop impedance
- "Circuit [n] R1+R2 [value]" - Ring continuity
- "Circuit [n] R2 [value]" - CPC continuity
- "Circuit [n] insulation [value]" - Insulation resistance
- "RCD trip time [value]" - RCD operating time in ms"""

    async def on_enter(self):
        userdata = self.session.userdata
        mode_text = "certificate" if userdata.mode == "certificate" else "knowledge"
        await self.session.say(
            f"Hello! I'm Sparky, your electrical certification assistant. "
            f"I'm in {mode_text} mode. How can I help you?"
        )

    # ==================== MODE SWITCHING ====================

    @function_tool()
    async def switch_to_knowledge_mode(self, context: RunContext_T) -> str:
        """Switch to knowledge mode for BS7671 regulation questions."""
        context.userdata.mode = "knowledge"
        await send_to_frontend(context.userdata, "mode_change")
        return "Switched to knowledge mode. Ask me anything about BS7671 regulations."

    @function_tool()
    async def switch_to_certificate_mode(self, context: RunContext_T) -> str:
        """Switch back to certificate mode for field updates."""
        context.userdata.mode = "certificate"
        await send_to_frontend(context.userdata, "mode_change")
        return "Switched to certificate mode. Ready to record your readings."

    # ==================== KNOWLEDGE QUERIES ====================

    @function_tool()
    async def knowledge_query(
        self,
        query: Annotated[str, Field(description="The electrical regulation question")],
        context: RunContext_T,
    ) -> str:
        """Answer questions about BS7671 regulations and electrical standards."""
        userdata = context.userdata
        query_lower = query.lower()

        # Try backend knowledge agent first for more comprehensive answers
        if userdata.auth_token:
            result = await call_backend_agent(
                "/agents/knowledge/query",
                {"query": query, "certificateType": userdata.certificate_type},
                userdata.auth_token
            )
            if result.get("success") and result.get("data", {}).get("answer"):
                return result["data"]["answer"]

        # Fallback to local knowledge base
        if "zs" in query_lower and "32" in query_lower and "type b" in query_lower:
            info = BS7671_KNOWLEDGE["max_zs_32a_type_b"]
            return f"Maximum Zs for 32A Type B MCB is {info['value']} {info['unit']} per {info['regulation']}."

        if "zs" in query_lower and "20" in query_lower:
            info = BS7671_KNOWLEDGE["max_zs_20a_type_b"]
            return f"Maximum Zs for 20A Type B MCB is {info['value']} {info['unit']} per {info['regulation']}."

        if "zs" in query_lower and "16" in query_lower:
            info = BS7671_KNOWLEDGE["max_zs_16a_type_b"]
            return f"Maximum Zs for 16A Type B MCB is {info['value']} {info['unit']} per {info['regulation']}."

        if "rcd" in query_lower and "bathroom" in query_lower:
            info = BS7671_KNOWLEDGE["rcd_bathroom"]
            return f"Bathrooms require {info['value']} RCD protection per {info['regulation']}."

        if "rcd" in query_lower and "outdoor" in query_lower:
            info = BS7671_KNOWLEDGE["rcd_outdoor"]
            return f"Outdoor sockets require {info['value']} RCD protection per {info['regulation']}."

        if "insulation" in query_lower and "min" in query_lower:
            info = BS7671_KNOWLEDGE["insulation_resistance_min"]
            return f"Minimum insulation resistance is {info['value']} {info['unit']} per {info['regulation']}."

        return "Please check BS7671 directly or ask about max Zs values, RCD requirements, or insulation resistance."

    @function_tool()
    async def validate_compliance(
        self,
        context: RunContext_T,
    ) -> str:
        """Validate current certificate data against BS7671 compliance requirements."""
        userdata = context.userdata

        if not userdata.auth_token:
            return "Compliance validation requires authentication. Please reconnect with valid credentials."

        # Gather current certificate data
        cert_data = {
            "client_name": userdata.certificate.client_name,
            "installation_address": userdata.certificate.installation_address,
            "supply_type": userdata.certificate.supply_type,
            "ze": userdata.certificate.external_loop_impedance_ze,
            "pfc": userdata.certificate.prospective_fault_current,
            "boards": {}
        }

        for board_name, board in userdata.certificate.boards.items():
            cert_data["boards"][board_name] = {
                "location": board.location,
                "zdb": board.zdb,
                "circuits": {}
            }
            for circuit_num, circuit in board.circuits.items():
                cert_data["boards"][board_name]["circuits"][circuit_num] = {
                    "designation": circuit.designation,
                    "rating_amps": circuit.rating_amps,
                    "overcurrent_device": circuit.overcurrent_device,
                    "r1_r2": circuit.r1_r2,
                    "r2": circuit.r2,
                    "zs": circuit.zs,
                    "insulation_live_earth": circuit.insulation_live_earth,
                    "rcd_trip_time": circuit.rcd_trip_time,
                }

        result = await call_backend_agent(
            "/agents/compliance/validate",
            {"certificateData": cert_data, "certificateType": userdata.certificate_type or "EIC"},
            userdata.auth_token
        )

        if result.get("success"):
            data = result.get("data", {})
            issues = data.get("issues", [])
            score = data.get("score", 0)

            if not issues:
                return f"Certificate passes all compliance checks. Completeness score: {score}%."

            error_count = len([i for i in issues if i.get("severity") == "error"])
            warning_count = len([i for i in issues if i.get("severity") == "warning"])

            response = f"Found {error_count} errors and {warning_count} warnings. "
            for issue in issues[:3]:  # Only report first 3 issues verbally
                response += f"{issue.get('field')}: {issue.get('issue')}. "

            return response
        else:
            return "Unable to validate compliance at this time. Please try again."

    @function_tool()
    async def get_observation_suggestions(
        self,
        context: RunContext_T,
    ) -> str:
        """Get AI-suggested observations based on current test results."""
        userdata = context.userdata

        if not userdata.auth_token:
            return "Observation suggestions require authentication."

        # Gather test results
        test_results = {"circuits": {}}
        for board_name, board in userdata.certificate.boards.items():
            for circuit_num, circuit in board.circuits.items():
                test_results["circuits"][f"{board_name}_{circuit_num}"] = {
                    "zs": circuit.zs,
                    "insulation": circuit.insulation_live_earth,
                    "rcd_time": circuit.rcd_trip_time,
                    "rating": circuit.rating_amps,
                }

        result = await call_backend_agent(
            "/agents/compliance/observations",
            {"testResults": test_results, "certificateType": userdata.certificate_type or "EIC"},
            userdata.auth_token
        )

        if result.get("success"):
            suggestions = result.get("data", {}).get("suggestions", [])
            if not suggestions:
                return "No observations to suggest based on current test results."

            response = f"I have {len(suggestions)} observation suggestions. "
            for s in suggestions[:2]:  # Report first 2 verbally
                response += f"{s.get('code')}: {s.get('description')}. "

            return response
        else:
            return "Unable to generate observation suggestions at this time."

    # ==================== SUPPLY CHARACTERISTICS ====================

    @function_tool()
    async def update_ze(
        self,
        ze_value: Annotated[str, Field(description="External earth fault loop impedance (Ze) in ohms")],
        context: RunContext_T,
    ) -> str:
        """Called when the user provides the Ze reading."""
        userdata = context.userdata
        userdata.certificate.external_loop_impedance_ze = ze_value
        queue_field_update(userdata, "external_loop_impedance_ze", ze_value, "supply")
        await send_to_frontend(userdata)
        return f"Ze recorded as {ze_value} ohms."

    @function_tool()
    async def update_supply_type(
        self,
        supply_type: Annotated[str, Field(description="Earthing system type: TN-S, TN-C-S, or TT")],
        context: RunContext_T,
    ) -> str:
        """Called when the user provides the supply/earthing system type."""
        userdata = context.userdata
        userdata.certificate.supply_type = supply_type.upper()
        queue_field_update(userdata, "supply_type", supply_type.upper(), "supply")
        await send_to_frontend(userdata)
        return f"Supply type recorded as {supply_type.upper()}."

    @function_tool()
    async def update_pfc(
        self,
        pfc_value: Annotated[str, Field(description="Prospective fault current in kA")],
        context: RunContext_T,
    ) -> str:
        """Called when the user provides the prospective fault current."""
        userdata = context.userdata
        userdata.certificate.prospective_fault_current = pfc_value
        queue_field_update(userdata, "prospective_fault_current", pfc_value, "supply")
        await send_to_frontend(userdata)
        return f"Prospective fault current recorded as {pfc_value} kA."

    # ==================== BOARD MANAGEMENT ====================

    @function_tool()
    async def select_board(
        self,
        board_name: Annotated[str, Field(description="Name of the distribution board")],
        context: RunContext_T,
    ) -> str:
        """Select a distribution board to work on."""
        userdata = context.userdata
        if board_name not in userdata.certificate.boards:
            userdata.certificate.boards[board_name] = BoardData(db_name=board_name)
        userdata.certificate.current_board = board_name
        userdata.certificate.current_circuit = None
        return f"Selected board: {board_name}. Ready for circuit readings."

    @function_tool()
    async def update_board_location(
        self,
        location: Annotated[str, Field(description="Location of the distribution board")],
        context: RunContext_T,
    ) -> str:
        """Update the location of the current distribution board."""
        userdata = context.userdata
        board_name = userdata.certificate.current_board
        if not board_name:
            return "Please select a board first."

        userdata.certificate.boards[board_name].location = location
        queue_field_update(userdata, f"boards.{board_name}.location", location, "boards")
        await send_to_frontend(userdata)
        return f"Board {board_name} location set to {location}."

    @function_tool()
    async def update_board_zdb(
        self,
        zdb_value: Annotated[str, Field(description="Ze at distribution board in ohms")],
        context: RunContext_T,
    ) -> str:
        """Update the Zdb reading."""
        userdata = context.userdata
        board_name = userdata.certificate.current_board
        if not board_name:
            return "Please select a board first."

        userdata.certificate.boards[board_name].zdb = zdb_value
        queue_field_update(userdata, f"boards.{board_name}.zdb", zdb_value, "boards")
        await send_to_frontend(userdata)
        return f"Zdb for {board_name} recorded as {zdb_value} ohms."

    # ==================== CIRCUIT UPDATES ====================

    @function_tool()
    async def update_circuit_r1_r2(
        self,
        circuit_number: Annotated[int, Field(description="Circuit position number")],
        r1_r2_value: Annotated[str, Field(description="R1+R2 ring continuity reading in ohms")],
        context: RunContext_T,
    ) -> str:
        """Update R1+R2 (ring continuity) for a circuit."""
        userdata = context.userdata
        board_name = userdata.certificate.current_board
        if not board_name:
            board_name = "Consumer Unit"
            userdata.certificate.boards[board_name] = BoardData(db_name=board_name)
            userdata.certificate.current_board = board_name

        board = userdata.certificate.boards[board_name]
        if circuit_number not in board.circuits:
            board.circuits[circuit_number] = CircuitData(position=circuit_number)

        board.circuits[circuit_number].r1_r2 = r1_r2_value
        userdata.certificate.current_circuit = circuit_number
        queue_field_update(userdata, f"circuits.{circuit_number}.r1_r2", r1_r2_value, "circuits")
        await send_to_frontend(userdata)
        return f"Circuit {circuit_number} R1+R2 recorded as {r1_r2_value} ohms."

    @function_tool()
    async def update_circuit_r2(
        self,
        circuit_number: Annotated[int, Field(description="Circuit position number")],
        r2_value: Annotated[str, Field(description="R2 CPC continuity reading in ohms")],
        context: RunContext_T,
    ) -> str:
        """Update R2 (CPC continuity) for a circuit."""
        userdata = context.userdata
        board_name = userdata.certificate.current_board or "Consumer Unit"
        if board_name not in userdata.certificate.boards:
            userdata.certificate.boards[board_name] = BoardData(db_name=board_name)
            userdata.certificate.current_board = board_name

        board = userdata.certificate.boards[board_name]
        if circuit_number not in board.circuits:
            board.circuits[circuit_number] = CircuitData(position=circuit_number)

        board.circuits[circuit_number].r2 = r2_value
        userdata.certificate.current_circuit = circuit_number
        queue_field_update(userdata, f"circuits.{circuit_number}.r2", r2_value, "circuits")
        await send_to_frontend(userdata)
        return f"Circuit {circuit_number} R2 recorded as {r2_value} ohms."

    @function_tool()
    async def update_circuit_zs(
        self,
        circuit_number: Annotated[int, Field(description="Circuit position number")],
        zs_value: Annotated[str, Field(description="Zs earth fault loop impedance in ohms")],
        context: RunContext_T,
    ) -> str:
        """Update Zs (earth fault loop impedance) for a circuit."""
        userdata = context.userdata
        board_name = userdata.certificate.current_board or "Consumer Unit"
        if board_name not in userdata.certificate.boards:
            userdata.certificate.boards[board_name] = BoardData(db_name=board_name)
            userdata.certificate.current_board = board_name

        board = userdata.certificate.boards[board_name]
        if circuit_number not in board.circuits:
            board.circuits[circuit_number] = CircuitData(position=circuit_number)

        board.circuits[circuit_number].zs = zs_value
        userdata.certificate.current_circuit = circuit_number
        queue_field_update(userdata, f"circuits.{circuit_number}.zs", zs_value, "circuits")
        await send_to_frontend(userdata)

        circuit = board.circuits[circuit_number]
        if circuit.rating_amps:
            max_zs = self._get_max_zs(circuit.rating_amps, circuit.overcurrent_device)
            if max_zs and float(zs_value) > float(max_zs):
                return f"Warning: Circuit {circuit_number} Zs of {zs_value} ohms exceeds maximum of {max_zs} ohms."

        return f"Circuit {circuit_number} Zs recorded as {zs_value} ohms."

    def _get_max_zs(self, rating: int, device_type: Optional[str]) -> Optional[str]:
        """Get maximum Zs for a given rating and device type"""
        type_b_values = {
            6: "7.28", 10: "4.37", 16: "2.73", 20: "2.19",
            25: "1.75", 32: "1.37", 40: "1.09", 50: "0.87"
        }
        return type_b_values.get(rating)

    @function_tool()
    async def update_circuit_insulation(
        self,
        circuit_number: Annotated[int, Field(description="Circuit position number")],
        insulation_value: Annotated[str, Field(description="Insulation resistance in megohms")],
        context: RunContext_T,
    ) -> str:
        """Update insulation resistance for a circuit."""
        userdata = context.userdata
        board_name = userdata.certificate.current_board or "Consumer Unit"
        if board_name not in userdata.certificate.boards:
            userdata.certificate.boards[board_name] = BoardData(db_name=board_name)
            userdata.certificate.current_board = board_name

        board = userdata.certificate.boards[board_name]
        if circuit_number not in board.circuits:
            board.circuits[circuit_number] = CircuitData(position=circuit_number)

        board.circuits[circuit_number].insulation_live_earth = insulation_value
        userdata.certificate.current_circuit = circuit_number
        queue_field_update(userdata, f"circuits.{circuit_number}.insulation_live_earth", insulation_value, "circuits")
        await send_to_frontend(userdata)

        if float(insulation_value) < 1.0:
            return f"Warning: Circuit {circuit_number} insulation of {insulation_value} megohms is below minimum of 1.0 megohms."

        return f"Circuit {circuit_number} insulation recorded as {insulation_value} megohms."

    @function_tool()
    async def update_circuit_rcd_time(
        self,
        circuit_number: Annotated[int, Field(description="Circuit position number")],
        trip_time: Annotated[str, Field(description="RCD trip time in milliseconds")],
        context: RunContext_T,
    ) -> str:
        """Update RCD trip time for a circuit."""
        userdata = context.userdata
        board_name = userdata.certificate.current_board or "Consumer Unit"
        if board_name not in userdata.certificate.boards:
            userdata.certificate.boards[board_name] = BoardData(db_name=board_name)
            userdata.certificate.current_board = board_name

        board = userdata.certificate.boards[board_name]
        if circuit_number not in board.circuits:
            board.circuits[circuit_number] = CircuitData(position=circuit_number)

        board.circuits[circuit_number].rcd_trip_time = trip_time
        userdata.certificate.current_circuit = circuit_number
        queue_field_update(userdata, f"circuits.{circuit_number}.rcd_trip_time", trip_time, "circuits")
        await send_to_frontend(userdata)

        if float(trip_time) > 300:
            return f"Warning: RCD trip time of {trip_time}ms exceeds maximum 300ms."

        return f"Circuit {circuit_number} RCD trip time recorded as {trip_time}ms."

    @function_tool()
    async def update_circuit_designation(
        self,
        circuit_number: Annotated[int, Field(description="Circuit position number")],
        designation: Annotated[str, Field(description="Circuit designation (e.g., 'Kitchen Ring')")],
        context: RunContext_T,
    ) -> str:
        """Update the designation for a circuit."""
        userdata = context.userdata
        board_name = userdata.certificate.current_board or "Consumer Unit"
        if board_name not in userdata.certificate.boards:
            userdata.certificate.boards[board_name] = BoardData(db_name=board_name)
            userdata.certificate.current_board = board_name

        board = userdata.certificate.boards[board_name]
        if circuit_number not in board.circuits:
            board.circuits[circuit_number] = CircuitData(position=circuit_number)

        board.circuits[circuit_number].designation = designation
        userdata.certificate.current_circuit = circuit_number
        queue_field_update(userdata, f"circuits.{circuit_number}.designation", designation, "circuits")
        await send_to_frontend(userdata)
        return f"Circuit {circuit_number} designation set to '{designation}'."

    @function_tool()
    async def update_circuit_rating(
        self,
        circuit_number: Annotated[int, Field(description="Circuit position number")],
        rating: Annotated[int, Field(description="Circuit breaker rating in amps")],
        context: RunContext_T,
    ) -> str:
        """Update the overcurrent device rating for a circuit."""
        userdata = context.userdata
        board_name = userdata.certificate.current_board or "Consumer Unit"
        if board_name not in userdata.certificate.boards:
            userdata.certificate.boards[board_name] = BoardData(db_name=board_name)
            userdata.certificate.current_board = board_name

        board = userdata.certificate.boards[board_name]
        if circuit_number not in board.circuits:
            board.circuits[circuit_number] = CircuitData(position=circuit_number)

        board.circuits[circuit_number].rating_amps = rating
        board.circuits[circuit_number].overcurrent_device = "Type B"
        userdata.certificate.current_circuit = circuit_number
        queue_field_update(userdata, f"circuits.{circuit_number}.rating_amps", rating, "circuits")
        await send_to_frontend(userdata)

        max_zs = self._get_max_zs(rating, "Type B")
        if max_zs:
            return f"Circuit {circuit_number} set to {rating}A Type B. Maximum Zs is {max_zs} ohms."
        return f"Circuit {circuit_number} set to {rating}A Type B."

    # ==================== CLIENT DETAILS ====================

    @function_tool()
    async def update_client_name(
        self,
        name: Annotated[str, Field(description="Client's name")],
        context: RunContext_T,
    ) -> str:
        """Update the client's name."""
        userdata = context.userdata
        userdata.certificate.client_name = name
        queue_field_update(userdata, "client_name", name, "client")
        await send_to_frontend(userdata)
        return f"Client name recorded as {name}."

    @function_tool()
    async def update_installation_address(
        self,
        address: Annotated[str, Field(description="Full installation address")],
        context: RunContext_T,
    ) -> str:
        """Update the installation address."""
        userdata = context.userdata
        userdata.certificate.installation_address = address
        queue_field_update(userdata, "installation_address", address, "installation")
        await send_to_frontend(userdata)
        return f"Installation address recorded."


async def request_fnc(req: JobRequest) -> None:
    """Accept all room join requests"""
    logger.info(f"Received request: {req}")
    await req.accept()


async def entrypoint(ctx: JobContext):
    """Main entry point for the voice agent"""
    await ctx.connect()

    # Extract metadata from room
    metadata = {}
    try:
        if ctx.room.metadata:
            metadata = json.loads(ctx.room.metadata)
    except Exception as e:
        logger.warning(f"Failed to parse room metadata: {e}")

    userdata = UserData(
        ctx=ctx,
        mode=metadata.get("mode", "certificate"),
        certificate_id=metadata.get("certificate_id"),
        certificate_type=metadata.get("certificate_type", "EIC"),
        auth_token=metadata.get("auth_token"),
        tenant_id=metadata.get("tenant_id"),
        user_id=metadata.get("user_id"),
    )

    # Initialize default board
    userdata.certificate.boards["Consumer Unit"] = BoardData(db_name="Consumer Unit")
    userdata.certificate.current_board = "Consumer Unit"

    session = AgentSession[UserData](
        userdata=userdata,
        llm=openai.LLM(model="gpt-4o-mini"),
        stt=deepgram.STT(model="nova-2-general"),
        tts=openai.TTS(voice="alloy", model="tts-1"),
        max_tool_steps=20,
    )

    @ctx.room.on("data_received")
    def handle_data(packet: rtc.DataPacket):
        """Handle data from frontend"""
        try:
            obj = json.loads(packet.data.decode("utf-8"))
            logger.info(f"Received data from frontend: {obj}")

            msg_type = obj.get("type")

            if msg_type == "mode_switch":
                userdata.mode = obj.get("mode", "certificate")
            elif msg_type == "select_board":
                board_name = obj.get("board")
                if board_name not in userdata.certificate.boards:
                    userdata.certificate.boards[board_name] = BoardData(db_name=board_name)
                userdata.certificate.current_board = board_name
            elif msg_type == "select_circuit":
                userdata.certificate.current_circuit = obj.get("circuit")

        except Exception as e:
            logger.error(f"Failed to parse data packet: {e}")

    await session.start(
        agent=ElectricalCertAgent(),
        room=ctx.room,
        room_input_options=RoomInputOptions(),
    )


if __name__ == "__main__":
    cli.run_app(WorkerOptions(
        entrypoint_fnc=entrypoint,
        request_fnc=request_fnc,
        agent_name="electricalcert-voice-agent"
    ))
