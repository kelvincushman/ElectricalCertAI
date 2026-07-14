from langflow.custom import CustomComponent
from langflow.inputs import StrInput, HandleInput, ListInput, BoolInput
from langflow.outputs import StrOutput
from langflow.schema import Data
from typing import List, Dict, Any
import json
import re

class MasterOrchestratorAgent(CustomComponent):
    display_name = "Master Orchestrator Agent"
    description = "Main agent that orchestrates all electrical certification tasks using sub-agents and tools"
    icon = "brain"
    
    inputs = [
        StrInput(
            name="user_query",
            display_name="User Query",
            info="The user's question or request"
        ),
        StrInput(
            name="user_id",
            display_name="User ID",
            info="Unique identifier for the user"
        ),
        HandleInput(
            name="data_ingestion_agent",
            display_name="Data Ingestion Agent",
            input_types=["str"],
            info="Agent specialized in data ingestion tasks"
        ),
        HandleInput(
            name="query_agent",
            display_name="Query Agent", 
            input_types=["str"],
            info="Agent specialized in answering electrical queries"
        ),
        HandleInput(
            name="vector_search_tool",
            display_name="Vector Search Tool",
            input_types=["str"],
            info="Vector database search component as tool"
        ),
        HandleInput(
            name="web_search_tool",
            display_name="Web Search Tool",
            input_types=["str"],
            info="Web search component as tool"
        ),
        HandleInput(
            name="user_profile_tool",
            display_name="User Profile Tool",
            input_types=["str"],
            info="User profile management component as tool"
        ),
        ListInput(
            name="available_tools",
            display_name="Available Tools",
            info="List of all available tools this agent can use"
        ),
        BoolInput(
            name="enable_multi_agent",
            display_name="Enable Multi-Agent",
            value=True,
            info="Allow delegation to specialized sub-agents"
        )
    ]
    
    outputs = [
        StrOutput(
            name="response",
            display_name="Orchestrated Response",
            method="orchestrate_request"
        )
    ]
    
    def orchestrate_request(self) -> str:
        """Main orchestration logic"""
        
        # Analyze the user query to determine the best approach
        query_analysis = self._analyze_query(self.user_query)
        
        # Determine which agents/tools to use
        execution_plan = self._create_execution_plan(query_analysis)
        
        # Execute the plan
        response = self._execute_plan(execution_plan)
        
        return response
    
    def _analyze_query(self, query: str) -> Dict[str, Any]:
        """Analyze the user query to understand intent and requirements"""
        
        query_lower = query.lower()
        
        analysis = {
            "intent": "unknown",
            "complexity": "simple",
            "requires_data_ingestion": False,
            "requires_vector_search": True,
            "requires_web_search": False,
            "requires_user_context": False,
            "electrical_topics": [],
            "confidence_threshold": 0.7
        }
        
        # Detect intent patterns
        if any(word in query_lower for word in ["ingest", "add", "process", "upload", "import"]):
            analysis["intent"] = "data_ingestion"
            analysis["requires_data_ingestion"] = True
            analysis["complexity"] = "complex"
        elif any(word in query_lower for word in ["what", "how", "why", "explain", "define"]):
            analysis["intent"] = "query_answer"
            analysis["requires_vector_search"] = True
        elif any(word in query_lower for word in ["latest", "recent", "new", "update", "2024", "2025"]):
            analysis["intent"] = "current_info"
            analysis["requires_web_search"] = True
            analysis["requires_vector_search"] = True
        elif any(word in query_lower for word in ["my", "progress", "profile", "history"]):
            analysis["intent"] = "user_specific"
            analysis["requires_user_context"] = True
        
        # Detect electrical topics
        electrical_keywords = {
            "nec": "National Electrical Code",
            "gfci": "Ground Fault Circuit Interrupter", 
            "afci": "Arc Fault Circuit Interrupter",
            "conduit": "Electrical Conduit",
            "grounding": "Electrical Grounding",
            "wiring": "Electrical Wiring",
            "circuit": "Electrical Circuits",
            "panel": "Electrical Panel",
            "breaker": "Circuit Breaker",
            "voltage": "Electrical Voltage",
            "amperage": "Electrical Current"
        }
        
        for keyword, topic in electrical_keywords.items():
            if keyword in query_lower:
                analysis["electrical_topics"].append(topic)
        
        # Determine complexity
        if len(analysis["electrical_topics"]) > 2 or analysis["requires_data_ingestion"]:
            analysis["complexity"] = "complex"
        elif analysis["requires_web_search"] and analysis["requires_vector_search"]:
            analysis["complexity"] = "medium"
        
        return analysis
    
    def _create_execution_plan(self, analysis: Dict[str, Any]) -> Dict[str, Any]:
        """Create an execution plan based on query analysis"""
        
        plan = {
            "steps": [],
            "primary_agent": None,
            "tools_needed": [],
            "parallel_execution": False
        }
        
        # Determine primary agent and execution strategy
        if analysis["intent"] == "data_ingestion":
            plan["primary_agent"] = "data_ingestion_agent"
            plan["steps"] = [
                {"action": "delegate_to_agent", "agent": "data_ingestion_agent", "params": {"query": self.user_query}}
            ]
        
        elif analysis["intent"] == "query_answer":
            plan["primary_agent"] = "query_agent"
            
            # Build step sequence
            steps = []
            
            # Always check user context first if available
            if analysis["requires_user_context"] and self.user_profile_tool:
                steps.append({
                    "action": "use_tool",
                    "tool": "user_profile_tool",
                    "params": {"user_id": self.user_id}
                })
            
            # Vector search first
            if analysis["requires_vector_search"] and self.vector_search_tool:
                steps.append({
                    "action": "use_tool", 
                    "tool": "vector_search_tool",
                    "params": {"query": self.user_query, "threshold": analysis["confidence_threshold"]}
                })
            
            # Web search if needed
            if analysis["requires_web_search"] and self.web_search_tool:
                steps.append({
                    "action": "use_tool",
                    "tool": "web_search_tool", 
                    "params": {"query": self.user_query}
                })
            
            # Final response generation
            steps.append({
                "action": "delegate_to_agent",
                "agent": "query_agent",
                "params": {"query": self.user_query, "context": "gathered_context"}
            })
            
            plan["steps"] = steps
            
        elif analysis["intent"] == "current_info":
            # Parallel execution for current info
            plan["parallel_execution"] = True
            plan["steps"] = [
                {
                    "action": "use_tool",
                    "tool": "vector_search_tool",
                    "params": {"query": self.user_query}
                },
                {
                    "action": "use_tool", 
                    "tool": "web_search_tool",
                    "params": {"query": self.user_query}
                }
            ]
            # Final synthesis step
            plan["steps"].append({
                "action": "delegate_to_agent",
                "agent": "query_agent", 
                "params": {"query": self.user_query, "context": "combined_context"}
            })
        
        return plan
    
    def _execute_plan(self, plan: Dict[str, Any]) -> str:
        """Execute the planned steps"""
        
        context = {}
        results = []
        
        try:
            if plan["parallel_execution"]:
                # Execute parallel steps (simplified for this example)
                for step in plan["steps"][:-1]:  # All but last step
                    result = self._execute_step(step, context)
                    results.append(result)
                
                # Combine results for final step
                context["combined_context"] = "\n\n".join(results)
                final_step = plan["steps"][-1]
                final_result = self._execute_step(final_step, context)
                return final_result
            
            else:
                # Sequential execution
                for step in plan["steps"]:
                    result = self._execute_step(step, context)
                    context["gathered_context"] = result
                    results.append(result)
                
                return results[-1] if results else "No results generated"
                
        except Exception as e:
            return f"Execution error: {str(e)}"
    
    def _execute_step(self, step: Dict[str, Any], context: Dict[str, Any]) -> str:
        """Execute a single step in the plan"""
        
        action = step["action"]
        
        if action == "use_tool":
            tool_name = step["tool"]
            params = step["params"]
            
            # Replace context placeholders in params
            for key, value in params.items():
                if isinstance(value, str) and value in context:
                    params[key] = context[value]
            
            # Execute the tool (simplified - in real implementation would call actual tool)
            if tool_name == "vector_search_tool" and self.vector_search_tool:
                return f"Vector search results for: {params.get('query', '')}"
            elif tool_name == "web_search_tool" and self.web_search_tool:
                return f"Web search results for: {params.get('query', '')}"
            elif tool_name == "user_profile_tool" and self.user_profile_tool:
                return f"User profile for: {params.get('user_id', '')}"
            else:
                return f"Tool {tool_name} executed with params: {params}"
        
        elif action == "delegate_to_agent":
            agent_name = step["agent"]
            params = step["params"]
            
            # Replace context placeholders
            for key, value in params.items():
                if isinstance(value, str) and value in context:
                    params[key] = context[value]
            
            # Delegate to agent (simplified)
            if agent_name == "data_ingestion_agent" and self.data_ingestion_agent:
                return f"Data ingestion agent processed: {params.get('query', '')}"
            elif agent_name == "query_agent" and self.query_agent:
                return f"Query agent answered: {params.get('query', '')} with context: {params.get('context', 'none')}"
            else:
                return f"Agent {agent_name} executed with params: {params}"
        
        return f"Unknown action: {action}"
    
    def get_system_prompt(self) -> str:
        """Get the system prompt for this orchestrator agent"""
        return """You are the Master Orchestrator Agent for an electrical certification assistant system.

Your role is to:
1. Analyze user queries to understand intent and complexity
2. Determine the best combination of sub-agents and tools to use
3. Coordinate execution across multiple agents and tools
4. Synthesize results into coherent responses

Available sub-agents:
- Data Ingestion Agent: Handles processing of videos, PDFs, and web content
- Query Agent: Specializes in answering electrical certification questions

Available tools:
- Vector Search Tool: Search electrical standards and documentation
- Web Search Tool: Find current regulations and updates  
- User Profile Tool: Access user progress and preferences

Decision framework:
1. For data ingestion requests → Use Data Ingestion Agent
2. For standard queries → Use Query Agent with Vector Search Tool
3. For current info → Use both Vector Search and Web Search Tools
4. For user-specific queries → Include User Profile Tool
5. For complex queries → Use multiple agents/tools in sequence or parallel

Always prioritize accuracy and cite sources when providing electrical code information."""

