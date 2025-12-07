import React from 'react';
import './Team.css';

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'John Smith',
      title: 'CEO and Founder',
      description: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy.'
    },
    {
      id: 2,
      name: 'Jane Doe',
      title: 'Director of Operations',
      description: '7+ years of experience in project management and team leadership. Strong organizational and communication skills.'
    },
    {
      id: 3,
      name: 'Michael Brown',
      title: 'Senior SEO Specialist',
      description: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization.'
    },
    {
      id: 4,
      name: 'Emily Johnson',
      title: 'PPC Manager',
      description: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis.'
    },
    {
      id: 5,
      name: 'Brian Williams',
      title: 'Social Media Specialist',
      description: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement.'
    },
    {
      id: 6,
      name: 'Sarah Kim',
      title: 'Content Creator',
      description: '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries.'
    }
  ];

  return (
    <section className="team">
      <div className="container">
        <div className="section-heading">
          <h2>
            <span className="highlight">Team</span>
          </h2>
        </div>
        <p className="section-description">
          Meet the skilled professionals behind our success
        </p>
        <div className="team-container">
          <div className="team-row">
            {teamMembers.slice(0, 3).map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-content">
                  <div className="team-person">
                    <div className="team-picture-name">
                      <div className="team-picture">
                        <div className="picture-shape">
                          <div className="picture-mask"></div>
                        </div>
                      </div>
                      <div className="team-name-title">
                        <h4 className="team-name">{member.name}</h4>
                        <p className="team-title">{member.title}</p>
                      </div>
                    </div>
                    <div className="team-social-icon">
                      <div className="social-circle">
                        <div className="linkedin-icon">in</div>
                      </div>
                    </div>
                  </div>
                  <div className="team-divider"></div>
                  <p className="team-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="team-row">
            {teamMembers.slice(3, 6).map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-content">
                  <div className="team-person">
                    <div className="team-picture-name">
                      <div className="team-picture">
                        <div className="picture-shape">
                          <div className="picture-mask"></div>
                        </div>
                      </div>
                      <div className="team-name-title">
                        <h4 className="team-name">{member.name}</h4>
                        <p className="team-title">{member.title}</p>
                      </div>
                    </div>
                    <div className="team-social-icon">
                      <div className="social-circle">
                        <div className="linkedin-icon">in</div>
                      </div>
                    </div>
                  </div>
                  <div className="team-divider"></div>
                  <p className="team-description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;

