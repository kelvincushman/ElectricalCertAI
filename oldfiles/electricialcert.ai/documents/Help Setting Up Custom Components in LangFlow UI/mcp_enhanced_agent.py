from langflow.custom import CustomComponent
from langflow.inputs import StrInput, HandleInput, ListInput, BoolInput, DictInput
from langflow.outputs import StrOutput
from langflow.schema import Data
from typing import List, Dict, Any
import json

class MCPEnhancedAgent(CustomComponent):
    display_name = "MCP Enhanced Agent"
    description = "Agent that leverages MCP servers for enhanced tool capabilities"
    icon = "brain-circuit"
    
    inputs = [
        StrInput(
            name="user_query",
            display_name="User Query",
            info="The user's question or request"
        ),
        StrInput(
            name="system_prompt",
            display_name="System Prompt",
            value="""You are an intelligent electrical certification assistant with access to powerful MCP tools.

Available MCP tool categories:
1. Data Processing Tools: For ingesting and processing electrical content
2. Search Tools: For finding information in databases and web
3. Analysis Tools: For analyzing electrical codes and standards
4. User Management Tools: For tracking progress and preferences

Tool Selection Strategy:
- Use data processing tools for content ingestion requests
- Use search tools for finding specific information
- Use analysis tools for complex electrical code questions
- Use user management tools for personalized responses

Always explain your reasoning and cite sources when providing electrical code information.""",
            multiline=True
        ),
        HandleInput(
            name="mcp_tools",
            display_name="MCP Tools",
            input_types=["Tool"],
            is_list=True,
            info="Connected MCP Tools components"
        ),
        HandleInput(
            name="vector_search_tool",
            display_name="Vector Search Tool",
            input_types=["Tool"],
            info="Local vector search capability"
        ),
        HandleInput(
            name="web_search_tool", 
            display_name="Web Search Tool",
            input_types=["Tool"],
            info="Web search capability"
        ),
        DictInput(
            name="user_context",
            display_name="User Context",
            value={},
            info="User-specific context and preferences"
        ),
        BoolInput(
            name="enable_tool_chaining",
            display_name="Enable Tool Chaining",
            value=True,
            info="Allow using multiple tools in sequence"
        ),
        BoolInput(
            name="enable_parallel_tools",
            display_name="Enable Parallel Tools",
            value=True,
            info="Allow using multiple tools simultaneously"
        )
    ]
    
    outputs = [
        StrOutput(
            name="response",
            display_name="Agent Response",
            method="process_query"
        )
    ]
    
    def process_query(self) -> str:
        """Process user query using available MCP tools and local tools"""
        
        # Analyze the query to determine tool strategy
        query_analysis = self._analyze_query(self.user_query)
        
        # Create execution plan
        execution_plan = self._create_execution_plan(query_analysis)
        
        # Execute the plan using available tools
        response = self._execute_plan(execution_plan)
        
        return response
    
    def _analyze_query(self, query: str) -> Dict[str, Any]:
        """Analyze query to determine optimal tool usage strategy"""
        
        query_lower = query.lower()
        
        analysis = {
            "intent": "unknown",
            "complexity": "simple",
            "electrical_topics": [],
            "requires_data_processing": False,
            "requires_search": True,
            "requires_analysis": False,
            "requires_user_context": False,
            "confidence_threshold": 0.7,
            "tool_strategy": "sequential"
        }
        
        # Intent detection
        if any(word in query_lower for word in ["ingest", "process", "add", "upload", "import"]):
            analysis["intent"] = "data_processing"
            analysis["requires_data_processing"] = True
            analysis["complexity"] = "complex"
        elif any(word in query_lower for word in ["analyze", "compare", "evaluate", "assess"]):
            analysis["intent"] = "analysis"
            analysis["requires_analysis"] = True
            analysis["complexity"] = "medium"
        elif any(word in query_lower for word in ["find", "search", "lookup", "what", "how"]):
            analysis["intent"] = "search"
            analysis["requires_search"] = True
        elif any(word in query_lower for word in ["my", "progress", "profile", "history"]):
            analysis["intent"] = "user_specific"
            analysis["requires_user_context"] = True
        
        # Complexity assessment
        if "latest" in query_lower or "recent" in query_lower:
            analysis["requires_search"] = True
            analysis["tool_strategy"] = "parallel"  # Search both vector DB and web
        
        # Electrical topic detection
        electrical_terms = {
            "nec": "National Electrical Code",
            "gfci": "Ground Fault Circuit Interrupter",
            "afci": "Arc Fault Circuit Interrupter", 
            "conduit": "Electrical Conduit",
            "grounding": "Electrical Grounding",
            "wiring": "Electrical Wiring",
            "circuit": "Electrical Circuits",
            "panel": "Electrical Panel",
            "breaker": "Circuit Breaker"
        }
        
        for term, topic in electrical_terms.items():
            if term in query_lower:
                analysis["electrical_topics"].append(topic)
        
        return analysis
    
    def _create_execution_plan(self, analysis: Dict[str, Any]) -> Dict[str, Any]:
        """Create execution plan based on query analysis"""
        
        plan = {
            "steps": [],
            "parallel_steps": [],
            "tool_sequence": [],
            "expected_output": "text_response"
        }
        
        # Data processing intent
        if analysis["intent"] == "data_processing":
            plan["steps"] = [
                {
                    "tool_type": "mcp_data_processing",
                    "action": "process_content",
                    "params": {"query": self.user_query}
                }
            ]
        
        # Search intent
        elif analysis["intent"] == "search":
            if analysis["tool_strategy"] == "parallel":
                plan["parallel_steps"] = [
                    {
                        "tool_type": "vector_search",
                        "action": "search",
                        "params": {"query": self.user_query, "threshold": analysis["confidence_threshold"]}
                    },
                    {
                        "tool_type": "web_search", 
                        "action": "search",
                        "params": {"query": self.user_query}
                    }
                ]
            else:
                plan["steps"] = [
                    {
                        "tool_type": "vector_search",
                        "action": "search", 
                        "params": {"query": self.user_query, "threshold": analysis["confidence_threshold"]}
                    }
                ]
        
        # Analysis intent
        elif analysis["intent"] == "analysis":
            plan["steps"] = [
                {
                    "tool_type": "vector_search",
                    "action": "search",
                    "params": {"query": self.user_query}
                },
                {
                    "tool_type": "mcp_analysis",
                    "action": "analyze",
                    "params": {"query": self.user_query, "context": "search_results"}
                }
            ]
        
        # User-specific intent
        elif analysis["intent"] == "user_specific":
            plan["steps"] = [
                {
                    "tool_type": "mcp_user_management",
                    "action": "get_user_profile",
                    "params": {"user_id": self.user_context.get("user_id", "unknown")}
                },
                {
                    "tool_type": "vector_search",
                    "action": "search",
                    "params": {"query": self.user_query, "user_context": "user_profile"}
                }
            ]
        
        return plan
    
    def _execute_plan(self, plan: Dict[str, Any]) -> str:
        """Execute the planned tool sequence"""
        
        results = []
        context = {}
        
        try:
            # Execute parallel steps if any
            if plan["parallel_steps"]:
                parallel_results = []
                for step in plan["parallel_steps"]:
                    result = self._execute_step(step, context)
                    parallel_results.append(result)
                
                # Combine parallel results
                context["parallel_results"] = parallel_results
                results.extend(parallel_results)
            
            # Execute sequential steps
            for step in plan["steps"]:
                result = self._execute_step(step, context)
                context["last_result"] = result
                results.append(result)
            
            # Generate final response
            final_response = self._generate_final_response(results, context)
            return final_response
            
        except Exception as e:
            return f"Error executing plan: {str(e)}"
    
    def _execute_step(self, step: Dict[str, Any], context: Dict[str, Any]) -> str:
        """Execute a single step in the plan"""
        
        tool_type = step["tool_type"]
        action = step["action"]
        params = step["params"]
        
        # Replace context placeholders in params
        for key, value in params.items():
            if isinstance(value, str) and value in context:
                params[key] = context[value]
        
        # Route to appropriate tool
        if tool_type == "vector_search" and self.vector_search_tool:
            return self._call_vector_search(params)
        elif tool_type == "web_search" and self.web_search_tool:
            return self._call_web_search(params)
        elif tool_type.startswith("mcp_") and self.mcp_tools:
            return self._call_mcp_tool(tool_type, action, params)
        else:
            return f"Tool {tool_type} not available"
    
    def _call_vector_search(self, params: Dict[str, Any]) -> str:
        """Call vector search tool"""
        # Simplified implementation - in real use, would call actual tool
        query = params.get("query", "")
        threshold = params.get("threshold", 0.7)
        return f"Vector search results for '{query}' (threshold: {threshold})"
    
    def _call_web_search(self, params: Dict[str, Any]) -> str:
        """Call web search tool"""
        # Simplified implementation - in real use, would call actual tool
        query = params.get("query", "")
        return f"Web search results for '{query}'"
    
    def _call_mcp_tool(self, tool_type: str, action: str, params: Dict[str, Any]) -> str:
        """Call appropriate MCP tool"""
        # Simplified implementation - in real use, would route to specific MCP tools
        
        if tool_type == "mcp_data_processing":
            return f"MCP data processing: {action} with params {params}"
        elif tool_type == "mcp_analysis":
            return f"MCP analysis: {action} with params {params}"
        elif tool_type == "mcp_user_management":
            return f"MCP user management: {action} with params {params}"
        else:
            return f"Unknown MCP tool: {tool_type}"
    
    def _generate_final_response(self, results: List[str], context: Dict[str, Any]) -> str:
        """Generate final response based on all tool results"""
        
        if not results:
            return "No results were generated from the available tools."
        
        # Combine results intelligently
        response_parts = []
        
        # Add context about user if available
        if "user_profile" in context:
            response_parts.append("Based on your profile and progress:")
        
        # Add main results
        for i, result in enumerate(results):
            if i == 0:
                response_parts.append(f"Primary result: {result}")
            else:
                response_parts.append(f"Additional information: {result}")
        
        # Add electrical safety disclaimer if relevant
        if any(term in self.user_query.lower() for term in ["wiring", "electrical", "circuit", "voltage"]):
            response_parts.append("\n⚠️ Safety Note: Always consult with a licensed electrician and follow local electrical codes for any electrical work.")
        
        return "\n\n".join(response_parts)
    
    def get_available_tools(self) -> List[str]:
        """Get list of available tools for this agent"""
        tools = []
        
        if self.vector_search_tool:
            tools.append("Vector Search")
        if self.web_search_tool:
            tools.append("Web Search")
        if self.mcp_tools:
            tools.extend([f"MCP Tool {i+1}" for i in range(len(self.mcp_tools))])
        
        return tools

