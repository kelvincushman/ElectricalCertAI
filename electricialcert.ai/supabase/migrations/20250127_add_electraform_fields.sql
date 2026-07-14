-- Add additional fields to certificates table for Electraform compatibility

ALTER TABLE certificates ADD COLUMN IF NOT EXISTS client_town VARCHAR(100);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS client_county VARCHAR(100);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS client_mobile VARCHAR(50);

ALTER TABLE certificates ADD COLUMN IF NOT EXISTS reasons_for_report TEXT;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS inspection_date DATE;

ALTER TABLE certificates ADD COLUMN IF NOT EXISTS occupier_name VARCHAR(200);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS installation_town VARCHAR(100);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS installation_county VARCHAR(100);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS installation_postcode VARCHAR(20);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS installation_phone VARCHAR(50);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS previous_certificate_no VARCHAR(100);

ALTER TABLE certificates ADD COLUMN IF NOT EXISTS evidence_of_alterations VARCHAR(20); -- yes/no/not_apparent
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS alterations_age INTEGER;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS installation_age INTEGER;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS previous_inspection_unknown BOOLEAN DEFAULT FALSE;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS previous_inspection_date DATE;

ALTER TABLE certificates ADD COLUMN IF NOT EXISTS premises_residential BOOLEAN DEFAULT FALSE;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS premises_commercial BOOLEAN DEFAULT FALSE;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS premises_industrial BOOLEAN DEFAULT FALSE;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS premises_other VARCHAR(200);

ALTER TABLE certificates ADD COLUMN IF NOT EXISTS records_available VARCHAR(10); -- yes/no
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS records_held_by VARCHAR(200);

-- Extent and Limitations section
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS extent_covered TEXT;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS agreed_limitations TEXT;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS operational_limitations JSONB; -- Array of {number, type, description}

-- Declaration section
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS overall_assessment VARCHAR(50); -- satisfactory/unsatisfactory
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS inspected_by_name VARCHAR(200);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS inspected_by_signature TEXT; -- Base64 encoded signature
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS inspected_by_position VARCHAR(200);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS inspected_by_date DATE;

ALTER TABLE certificates ADD COLUMN IF NOT EXISTS report_authorised_by_name VARCHAR(200);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS report_authorised_by_signature TEXT;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS report_authorised_by_position VARCHAR(200);
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS report_authorised_by_date DATE;

-- Next inspection
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS next_inspection_date DATE;
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS next_inspection_months INTEGER;

-- Summary section
ALTER TABLE certificates ADD COLUMN IF NOT EXISTS summary_of_installation TEXT;