#!/bin/bash

# Deep Cleanup Script for ElectricalCertAI
# Moves all outdated documentation to /oldfiles

echo "🧹 Starting deep cleanup of outdated files..."

# Create directory structure
mkdir -p oldfiles/{docs,electricialcert.ai/{documents,setup,oldcode}}
mkdir -p oldfiles/docs/{integrations,setup,workflows,architecture,security}
mkdir -p oldfiles/electricialcert.ai/documents/{site_structure,electraform_complete_extraction,langflow}

# Move main docs that are outdated
echo "📁 Moving outdated main documentation..."
[ -f docs/DEMO_SETUP.md ] && mv docs/DEMO_SETUP.md oldfiles/docs/
[ -f docs/ELECTRAFORM_PAGES_IMPLEMENTATION.md ] && mv docs/ELECTRAFORM_PAGES_IMPLEMENTATION.md oldfiles/docs/
[ -f docs/CERTIFICATE_EDITING_IMPLEMENTATION_PLAN.md ] && mv docs/CERTIFICATE_EDITING_IMPLEMENTATION_PLAN.md oldfiles/docs/

# Move old voice/audio related docs (not LiveKit)
echo "🎤 Moving old voice implementation docs..."
find . -name "*ELEVENLABS*" -o -name "*ElevenLabs*" -o -name "*VOICE_ORB*" -o -name "*voice_command_interface*" | grep -v oldfiles | grep -v node_modules | grep -v .git | while read file; do
    dest_dir=$(dirname "$file" | sed 's|^\./||')
    mkdir -p "oldfiles/$dest_dir"
    mv "$file" "oldfiles/$dest_dir/" 2>/dev/null && echo "  Moved: $file"
done

# Move Langflow documentation (keeping only MCP placeholder)
echo "🔧 Moving Langflow setup docs..."
find . -name "*LANGFLOW*" -o -name "*Langflow*" -o -name "*langflow*" | grep -v oldfiles | grep -v node_modules | grep -v .git | grep -v services | while read file; do
    if [[ ! "$file" =~ "mcpRagService" ]] && [[ ! "$file" =~ "langflowService" ]]; then
        dest_dir=$(dirname "$file" | sed 's|^\./||')
        mkdir -p "oldfiles/$dest_dir"
        mv "$file" "oldfiles/$dest_dir/" 2>/dev/null && echo "  Moved: $file"
    fi
done

# Move old UI guides
echo "🎨 Moving outdated UI guides..."
[ -f docs/MINIMAL_UI_GUIDE.md ] && mv docs/MINIMAL_UI_GUIDE.md oldfiles/docs/
[ -f docs/OPTIMIZED_ARCHITECTURE.md ] && mv docs/OPTIMIZED_ARCHITECTURE.md oldfiles/docs/
[ -f docs/VOICE_ORB_DESIGN.md ] && mv docs/VOICE_ORB_DESIGN.md oldfiles/docs/

# Move duplicate/old CLAUDE.md files (keep only root one)
echo "📝 Consolidating CLAUDE.md files..."
find . -name "CLAUDE.md" -not -path "./CLAUDE.md" | grep -v oldfiles | grep -v node_modules | while read file; do
    dest_dir=$(dirname "$file" | sed 's|^\./||')
    mkdir -p "oldfiles/$dest_dir"
    mv "$file" "oldfiles/$dest_dir/" 2>/dev/null && echo "  Moved duplicate: $file"
done

# Move old test files for voice implementations
echo "🧪 Moving old test files..."
find . -name "test-elevenlabs*" -o -name "test-resemble*" -o -name "*voice_test*" | grep -v oldfiles | grep -v node_modules | grep -v livekit | while read file; do
    dest_dir=$(dirname "$file" | sed 's|^\./||')
    mkdir -p "oldfiles/$dest_dir"
    mv "$file" "oldfiles/$dest_dir/" 2>/dev/null && echo "  Moved: $file"
done

# Move duplicate documentation in electricialcert.ai/documents
echo "📚 Cleaning up duplicate documentation..."
cd electricialcert.ai/documents 2>/dev/null && {
    # Move duplicates that exist in /docs
    for file in *.md; do
        if [ -f "../../docs/$file" ] && [ "$file" != "README.md" ]; then
            mv "$file" "../../oldfiles/electricialcert.ai/documents/" 2>/dev/null && echo "  Moved duplicate: $file"
        fi
    done
    cd ../..
}

# Move old setup files not related to current implementation
echo "⚙️ Moving outdated setup files..."
find electricialcert.ai -name "*ELEVENLABS*" -o -name "*DEMO_SETUP*" -o -name "*IMPLEMENTATION_PLAN*" | grep -v oldfiles | grep -v node_modules | while read file; do
    dest_dir=$(dirname "$file" | sed 's|^\./||')
    mkdir -p "oldfiles/$dest_dir"
    mv "$file" "oldfiles/$dest_dir/" 2>/dev/null && echo "  Moved: $file"
done

# Clean up site structure duplicates
echo "🏗️ Cleaning site structure documentation..."
if [ -d "electricialcert.ai/documents/site structure" ]; then
    mv "electricialcert.ai/documents/site structure" "oldfiles/electricialcert.ai/documents/" 2>/dev/null
    echo "  Moved site structure folder"
fi

# Move Help Setting Up Custom Components (old Langflow)
if [ -d "electricialcert.ai/documents/Help Setting Up Custom Components in LangFlow UI" ]; then
    mv "electricialcert.ai/documents/Help Setting Up Custom Components in LangFlow UI" "oldfiles/electricialcert.ai/documents/" 2>/dev/null
    echo "  Moved Langflow UI setup folder"
fi

# Move electraform_complete_extraction if it's redundant
if [ -d "electricialcert.ai/documents/electraform_complete_extraction" ]; then
    echo "  Moving large electraform extraction folder..."
    mv "electricialcert.ai/documents/electraform_complete_extraction" "oldfiles/electricialcert.ai/documents/" 2>/dev/null
fi

# Clean up old deployment and setup docs that are duplicated
echo "🚀 Cleaning deployment documentation..."
find . -name "DEPLOYMENT_*.md" -o -name "SETUP_*.md" | grep -v oldfiles | grep -v node_modules | while read file; do
    filename=$(basename "$file")
    dir=$(dirname "$file")
    # Check if there's a newer version or duplicate
    count=$(find . -name "$filename" | grep -v oldfiles | wc -l)
    if [ "$count" -gt 1 ] && [ "$dir" != "./docs" ]; then
        dest_dir=$(dirname "$file" | sed 's|^\./||')
        mkdir -p "oldfiles/$dest_dir"
        mv "$file" "oldfiles/$dest_dir/" 2>/dev/null && echo "  Moved duplicate: $file"
    fi
done

echo "✅ Cleanup complete!"
echo ""
echo "📊 Summary:"
echo "  - Old voice implementation docs moved"
echo "  - Langflow setup guides archived"
echo "  - Duplicate documentation consolidated"
echo "  - Outdated implementation plans archived"
echo ""
echo "📁 All outdated files are now in: /oldfiles"
echo "💡 Remember to commit these changes!"