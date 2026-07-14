-- Create boards table
CREATE TABLE IF NOT EXISTS boards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  certificate_id UUID REFERENCES certificates(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  db_name VARCHAR(100),
  supplied_from VARCHAR(100),
  supply_polarity_confirmed BOOLEAN DEFAULT FALSE,
  location VARCHAR(200),
  no_of_ways INTEGER,
  no_of_phases INTEGER,
  phase_sequence_confirmed BOOLEAN DEFAULT FALSE,
  spd_type_t1 BOOLEAN DEFAULT FALSE,
  spd_type_t2 BOOLEAN DEFAULT FALSE,
  spd_type_t3 BOOLEAN DEFAULT FALSE,
  spd_operation_confirmed BOOLEAN DEFAULT FALSE,
  bs_en VARCHAR(50),
  rating_a DECIMAL(10,2),
  voltage_rating_v DECIMAL(10,2),
  zdb DECIMAL(10,4), -- Distribution board impedance in Ohms
  ipf DECIMAL(10,2), -- Prospective fault current in kA
  rcd_time DECIMAL(10,2), -- RCD operating time in ms
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create circuits table
CREATE TABLE IF NOT EXISTS circuits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  board_id UUID REFERENCES boards(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  circuit_number VARCHAR(20),
  designation VARCHAR(200),
  
  -- Circuit Configuration (15 columns)
  no_of_points VARCHAR(20),
  wiring_type VARCHAR(20),
  live_conductor_mm2 VARCHAR(10),
  cpc_mm2 VARCHAR(10),
  length_m VARCHAR(10),
  bs_en VARCHAR(50),
  rating_a VARCHAR(10),
  short_circuit_capacity_ka VARCHAR(10),
  voltage_v VARCHAR(10),
  max_zs DECIMAL(10,4), -- Maximum earth fault loop impedance
  rcd_type VARCHAR(10),
  rcd_rating_ma VARCHAR(10),
  
  -- Test Results
  r1_r2 DECIMAL(10,4),
  zs DECIMAL(10,4),
  insulation_resistance_l_l DECIMAL(10,2),
  insulation_resistance_l_e DECIMAL(10,2),
  insulation_resistance_l_n DECIMAL(10,2),
  polarity VARCHAR(20),
  rcd_time_x1 DECIMAL(10,2),
  rcd_time_x5 DECIMAL(10,2),
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_boards_certificate_id ON boards(certificate_id);
CREATE INDEX idx_boards_user_id ON boards(user_id);
CREATE INDEX idx_circuits_board_id ON circuits(board_id);
CREATE INDEX idx_circuits_user_id ON circuits(user_id);
CREATE INDEX idx_circuits_position ON circuits(board_id, position);

-- Enable RLS
ALTER TABLE boards ENABLE ROW LEVEL SECURITY;
ALTER TABLE circuits ENABLE ROW LEVEL SECURITY;

-- RLS Policies for boards
CREATE POLICY "Users can view their own boards" ON boards
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own boards" ON boards
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own boards" ON boards
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own boards" ON boards
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for circuits
CREATE POLICY "Users can view their own circuits" ON circuits
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own circuits" ON circuits
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own circuits" ON circuits
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own circuits" ON circuits
  FOR DELETE USING (auth.uid() = user_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_boards_updated_at BEFORE UPDATE ON boards
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_circuits_updated_at BEFORE UPDATE ON circuits
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();