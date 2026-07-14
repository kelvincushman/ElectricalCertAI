# Image Recognition System for Electrical Components

## Overview

The image recognition system is a core component of the Electrical Certificate App, designed to identify and extract information from electrical distribution boards and components through photos taken by electricians. This system aims to minimize manual data entry by automatically recognizing circuit breakers, MCBs, RCDs, and other electrical components, along with their specifications.

## System Components

### 1. Image Capture Module

- **High-Resolution Capture**: Optimized camera settings for clear images in various lighting conditions
- **Guided Capture Interface**: On-screen guides to help electricians take optimal photos
- **Multi-Image Support**: Ability to capture multiple images of the distribution board from different angles
- **Flash Control**: Automatic flash adjustment based on lighting conditions
- **Image Stabilization**: Software-based stabilization to reduce blur
- **QR/Barcode Recognition**: Optional scanning of component barcodes when available

### 2. Image Pre-processing Pipeline

- **Noise Reduction**: Filtering to remove image noise
- **Perspective Correction**: Adjusting skewed images to proper orientation
- **Contrast Enhancement**: Improving visibility of text and component details
- **Image Segmentation**: Dividing the image into regions of interest
- **Text Area Detection**: Identifying areas containing text for OCR processing
- **Component Isolation**: Separating individual components for classification

### 3. Component Recognition Engine

- **Classification Model**: Deep learning model trained to identify:
  - MCB types (BS EN 60898 Type B/C/D, BS 3871 Types, etc.)
  - RCDs and RCBOs
  - Fuses (BS 88-2.2, BS 88-6, BS 1361, etc.)
  - Distribution board makes and models
  - Cable types and sizes
  
- **Specification Recognition**: Identifying key specifications such as:
  - Amperage ratings (up to 100A as specified)
  - Breaking capacity
  - Tripping characteristics
  - Manufacturer information

- **OCR Integration**: Optical Character Recognition for extracting text from:
  - Component labels
  - Rating plates
  - Serial numbers
  - Warning labels

### 4. Technical Data Matching

- **Component Database**: Comprehensive database of electrical components including:
  - BS EN 60898 MCB Types (B, C, D, 1, 2, 3)
  - BS EN 61009 RCBO Types
  - BS 3871 MCB Types
  - BS EN 60947-2 MCB/MCCB/ACB Types
  - BS 88 Fuse Types
  - BS 1361 Fuse Types
  - BS 1362 Fuse Types
  - BS 3036 Semi-enclosed Fuses

- **Specification Lookup**: Matching recognized components to their standard specifications
- **Zs Values Database**: Integration with Max Zs values for different device types
- **Fault Code Integration**: Association with fault codes (1, 2, 3, and FI)

### 5. Confidence Scoring and Verification

- **Confidence Metrics**: Probability scores for each recognition result
- **Uncertainty Handling**: Flagging uncertain recognitions for manual verification
- **Alternative Suggestions**: Providing multiple options when recognition confidence is low
- **Visual Feedback**: Highlighting recognized components in the image for user verification
- **Manual Override**: Easy interface for correcting misidentifications

## Training and Model Development

### 1. Training Dataset

- **Diverse Component Library**: Thousands of images of different electrical components
- **Varied Conditions**: Images taken under different lighting, angles, and environments
- **Annotated Data**: Professionally labeled images for supervised learning
- **Augmented Dataset**: Synthetic variations to improve model robustness
- **Continuous Expansion**: System for adding new components as they enter the market

### 2. Model Architecture

- **Convolutional Neural Networks (CNN)**: For general component classification
- **Region-based CNNs**: For locating and identifying multiple components in a single image
- **Transformer-based Models**: For handling text recognition and contextual understanding
- **Ensemble Approach**: Combining multiple models for improved accuracy

### 3. Training Methodology

- **Transfer Learning**: Building upon pre-trained computer vision models
- **Fine-tuning**: Specialized training for electrical component recognition
- **Active Learning**: Incorporating user corrections to improve the model over time
- **Continuous Training**: Regular model updates based on new data

## Integration with Certificate Generation

### 1. Data Extraction and Mapping

- **Field Mapping**: Automatically mapping recognized components to certificate fields
- **Data Structuring**: Organizing extracted information into certificate-ready format
- **Validation Rules**: Checking extracted data against BS7671 requirements
- **Default Values**: Intelligent filling of standard values based on recognized components

### 2. User Verification Flow

- **Recognition Review**: Interface for reviewing and confirming recognized components
- **Correction Mechanism**: Simple tools for adjusting or correcting recognition errors
- **Voice Confirmation**: Option to confirm or correct recognitions via voice commands
- **Hybrid Input**: Seamless combination of image recognition, voice input, and manual entry

## Performance Considerations

### 1. Processing Location

- **On-device Processing**: Initial component detection performed on the mobile device
- **Cloud Processing**: Complex recognition tasks offloaded to cloud when needed
- **Hybrid Approach**: Balancing speed and accuracy based on connection availability

### 2. Optimization

- **Model Quantization**: Reduced precision models for mobile performance
- **Batch Processing**: Efficient handling of multiple images
- **Progressive Loading**: Quick initial results with refinements as processing completes
- **Memory Management**: Efficient use of device resources

### 3. Offline Capability

- **Cached Models**: Core recognition capabilities available without internet connection
- **Limited Component Database**: Essential component data stored locally
- **Deferred Cloud Processing**: Queuing complex recognition tasks for when connection is available

## Future Enhancements

### 1. Advanced Recognition Capabilities

- **Wiring Recognition**: Identifying connection patterns between components
- **Thermal Imaging Integration**: Optional support for thermal images to identify potential issues
- **3D Modeling**: Creating spatial models of distribution boards from multiple images
- **Wear and Damage Detection**: Identifying components that may need replacement

### 2. Augmented Reality Features

- **Real-time Overlay**: Displaying component information in real-time through the camera view
- **Interactive Guidance**: Step-by-step guidance for complex board inspections
- **Visual Alerts**: Highlighting potential issues or non-compliant installations

### 3. Learning and Adaptation

- **Personalized Models**: Adapting to individual electrician's common components and installations
- **Regional Specialization**: Focusing on components common in specific geographic areas
- **Installation Type Optimization**: Specialized recognition for residential, commercial, or industrial settings
