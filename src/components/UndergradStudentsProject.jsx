import React, { useState } from 'react';
import { GitHub, Search, ArrowOutward, GroupsOutlined, CodeOutlined, PsychologyOutlined, SportsEsportsOutlined, SchoolOutlined } from '@mui/icons-material';
import './UndergradStudentsProject.scss';

const projects = [
  {
    "id": 1,
    "name": "AGGIEREVIEW",
    "category": "Unspecified",
    "members": [
      "Abdoul Zeba",
      "Abdullah Zubair",
      "Jason Momanyi",
      "Robert Reid"
    ],
    "facultyAdvisor": [],
    "repos": []
  },
  {
    "id": 2,
    "name": "VR game that simulates the real-life effects of alcohol",
    "category": "Virtual Reality",
    "members": [
      "Justin Nguyen",
      "Melvin Marin Avelino",
      "Jaylan Hunter",
      "Kristopher Poston",
      "Cameron Allen"
    ],
    "facultyAdvisor": [],
    "repos": [
      {
        "label": "GitHub Repository",
        "url": "https://github.com/jalenangus/SeniorProject"
      }
    ]
  },
  {
    "id": 3,
    "name": "THE RIGHT BEAT",
    "category": "Unspecified",
    "members": [
      "Nandi Hawkins",
      "Jaidan Sullivan",
      "Jonathan Little"
    ],
    "facultyAdvisor": [],
    "repos": [
      {
        "label": "GitHub Repository",
        "url": "https://github.com/nanhawku/COMP496_Group1Code"
      }
    ]
  },
  {
    "id": 4,
    "name": "MY CNN",
    "category": "AI & Computing",
    "members": [
      "Bryce Dinkins",
      "Sequoia Quinn",
      "Sanai McClary",
      "Kelvin Rattley"
    ],
    "facultyAdvisor": [],
    "repos": []
  },
  {
    "id": 5,
    "name": "EXPLAINABLE AI FOR PHENOTYPE PREDICTION",
    "category": "AI & Computing",
    "members": [
      "Kori Jackson",
      "Micah Hill",
      "Jalen Angus",
      "Cameron Tatum"
    ],
    "facultyAdvisor": [],
    "repos": []
  },
  {
    "id": 6,
    "name": "NANNYBOT",
    "category": "Unspecified",
    "members": [
      "Aryaunna Armstrong",
      "A'reya Davis",
      "Kaciopey Ikounga"
    ],
    "facultyAdvisor": [],
    "repos": [
      {
        "label": "GitHub Repository",
        "url": "https://github.com/Atarmstrong1/Nannybot"
      }
    ]