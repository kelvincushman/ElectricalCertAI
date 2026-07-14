from langflow.custom import CustomComponent
from langflow.inputs import StrInput, HandleInput, BoolInput
from langflow.outputs import StrOutput
from langflow.schema import Data
from typing import List, Dict, Any
import json

class ComponentToolWrapper(CustomComponent):
    display_name = "Component Tool Wrapper"
    description = "Wraps any component to be used as a tool by LLM agents"
    icon = "tool"
    
    inputs = [
        StrInput(
            name="tool_name",
            display_name="Tool Name",
            info="Name that the agent will use to call this tool"
        ),
        StrInput(
            name="tool_description",
            display_name="Tool Description", 
            info="Description of what this tool does for the agent"
        ),
        HandleInput(
            name="component_input",
            display_name="Component to Wrap",
            input_types=["Data", "str", "dict", "list"]
        ),
        StrInput(
            name="input_schema",
            display_name="Input Schema",
            info="JSON schema describing the tool's input parameters",
            value='{"type": "object", "properties": {"query": {"type": "string"}}}'
        ),
        BoolInput(
            name="return_raw_output",
            display_name="Return Raw Output",
            value=False,
            info="Return raw component output vs formatted for agent"
        )
    ]
    
    outputs = [
        StrOutput(
            name="tool_definition",
            display_name="Tool Definition",
            method="create_tool_definition"
        )
    ]
    
    def create_tool_definition(self) -> str:
        """Create a tool definition that agents can use"""
        
        # Parse input schema
        try:
            schema = json.loads(self.input_schema)
        except:
            schema = {"type": "object", "properties": {"query": {"type": "string"}}}
        
        tool_def = {
            "name": self.tool_name,
            "description": self.tool_description,
            "input_schema": schema,
            "component_id": id(self),
            "return_raw": self.return_raw_output
        }
        
        return json.dumps(tool_def, indent=2)
    
    def execute_tool(self, parameters: Dict[str, Any]) -> str:
        """Execute the wrapped component with given parameters"""
        try:
            # Process the component with the provided parameters
            if hasattr(self.component_input, '__call__'):
                result = self.component_input(**parameters)
            else:
                result = self.component_input
            
            # Format output for agent consumption
            if self.return_raw_output:
                return str(result)
            else:
                return self._format_for_agent(result)
                
        except Exception as e:
            return f"Tool execution error: {str(e)}"
    
    def _format_for_agent(self, result: Any) -> str:
        """Format component output for agent consumption"""
        if isinstance(result, list):
            if all(isinstance(item, Data) for item in result):
                # Format Data objects
                formatted_items = []
                for item in result[:5]:  # Limit to first 5 items
                    formatted_items.append(f"Content: {item.text[:200]}...")
                return "\n\n".join(formatted_items)
            else:
                return "\n".join(str(item) for item in result[:5])
        elif isinstance(result, Data):
            return f"Content: {result.text}\nMetadata: {result.metadata}"
        else:
            return str(result)

