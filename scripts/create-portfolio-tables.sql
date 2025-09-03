-- Create portfolio table with proper structure
CREATE TABLE IF NOT EXISTS portfolio (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  objective TEXT,
  description TEXT,
  phone VARCHAR(50),
  email VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  linkedin VARCHAR(255),
  github VARCHAR(255),
  education JSONB DEFAULT '[]',
  skills JSONB DEFAULT '{"programming":[],"frameworks":[],"databases":[],"tools":[],"web":[]}',
  strengths JSONB DEFAULT '[]',
  projects JSONB DEFAULT '[]',
  certifications JSONB DEFAULT '[]',
  achievements JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contacts table with enhanced structure
CREATE TABLE IF NOT EXISTS contacts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(500),
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new',
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for portfolio table
DROP TRIGGER IF EXISTS update_portfolio_updated_at ON portfolio;
CREATE TRIGGER update_portfolio_updated_at 
    BEFORE UPDATE ON portfolio 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Create function to mark contact as read
CREATE OR REPLACE FUNCTION mark_contact_as_read()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'read' AND (OLD.status IS NULL OR OLD.status != 'read') THEN
        NEW.read_at = NOW();
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for contacts table
DROP TRIGGER IF EXISTS update_contact_read_status ON contacts;
CREATE TRIGGER update_contact_read_status
    BEFORE UPDATE ON contacts
    FOR EACH ROW
    EXECUTE FUNCTION mark_contact_as_read();

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_portfolio_updated_at ON portfolio(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contacts_status ON contacts(status);
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);

-- Insert default portfolio data if not exists
INSERT INTO portfolio (
  id, name, title, objective, description, phone, email, location, linkedin, github,
  education, skills, strengths, projects, certifications, achievements
) 
SELECT 
  1,
  'Golla Jai Ram',
  'AI&ML Student & Python Developer',
  'Seeking a responsible position to apply my technical and interpersonal skills effectively',
  'I''m a dedicated 4th year B.Tech student specializing in Artificial Intelligence and Machine Learning at Malla Reddy University, Hyderabad. With a strong foundation in Python programming and web development using Django, I''m passionate about leveraging technology to solve real-world problems. My experience spans from building comprehensive web applications to developing machine learning models for predictive analytics.',
  '+91 7013555630',
  'jairamgolla03@gmail.com',
  'Hyderabad, India',
  'linkedin.com/in/jairamgolla',
  'github.com/jairamgolla07',
  '[
    {
      "institution": "Malla Reddy University, Hyderabad",
      "degree": "Bachelor of Technology - Artificial Intelligence & Machine Learning",
      "duration": "2022 - 2026",
      "grade": "CGPA: 9.16/10",
      "description": "Current Status: 4th Year, 1st Semester. Specializing in AI/ML with strong focus on Python programming, data analytics, and machine learning algorithms."
    },
    {
      "institution": "Resonance Junior College, Khammam",
      "degree": "Intermediate (12th) - Board of Intermediate Education",
      "duration": "2020 - 2022",
      "grade": "CGPA: 9.3/10",
      "description": "Strong foundation in Mathematics, Physics, and Chemistry."
    },
    {
      "institution": "SVM Central Public School, Khammam",
      "degree": "Secondary Education (10th) - Board of Secondary Education",
      "duration": "2019 - 2020",
      "grade": "Marks: 326/500",
      "description": "Solid academic foundation with consistent performance."
    }
  ]'::jsonb,
  '{
    "programming": ["Python", "Java"],
    "frameworks": ["Django", "Flask"],
    "databases": ["MySQL", "MongoDB"],
    "tools": ["Scikit-Learn", "Numpy"],
    "web": ["HTML", "CSS", "JavaScript"]
  }'::jsonb,
  '["Good Communication Skills", "Leadership Traits", "Time Bound", "Logical Thinking", "Positive Attitude"]'::jsonb,
  '[
    {
      "title": "WAKE WATCH",
      "duration": "2024",
      "description": "A Deep Learning Approach For Drowsiness Detection system that monitors driver alertness using computer vision and machine learning algorithms to prevent accidents caused by drowsy driving.",
      "technologies": ["Deep Learning", "Computer Vision", "Python", "OpenCV"]
    },
    {
      "title": "ClimaSense",
      "duration": "2024",
      "description": "IoT-Enabled Weather Forecasting System that collects real-time environmental data using sensors and provides accurate weather predictions through cloud-based analytics and machine learning.",
      "technologies": ["IoT", "Arduino", "Sensors", "Cloud Analytics"]
    },
    {
      "title": "Student Management System",
      "duration": "June-July, 2025",
      "description": "Comprehensive system built with Python, Django, TKinter, and SQL for handling student registration, course assignment, and record management with both web and desktop interfaces.",
      "technologies": ["Python", "Django", "TKinter", "SQL"]
    }
  ]'::jsonb,
  '[
    {
      "title": "AWS Academy Graduate - AWS Academy Cloud Foundations",
      "organization": "Amazon Web Services",
      "date": "2024",
      "certificateId": "e745a3ef33723d6bdad405b9bc61d2b0",
      "description": "Student ID: STU64edfb4ed37df169331796"
    },
    {
      "title": "Python Web Development",
      "organization": "ICT Academy (Infosys Foundation Initiative)",
      "date": "2024",
      "description": "Comprehensive web development training using Python and Django framework."
    }
  ]'::jsonb,
  '[
    {
      "title": "Student Member",
      "organization": "CSI Chapter Hyderabad - Computer Society of India",
      "duration": "Sep 2024 - Sep 2025",
      "description": "Active member of India''s premier IT professional society. Participating in technical workshops and seminars."
    },
    {
      "title": "Expert Committee Member",
      "organization": "Youth Diplomatic Club - Malla Reddy University",
      "duration": "Current",
      "description": "Contributing to diplomatic activities. Organizing events and workshops."
    }
  ]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM portfolio WHERE id = 1);
