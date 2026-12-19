// Edit the arrays below to add, update, or remove portfolio entries.
// In a project, leave unavailable fields out or set them to an empty value; they will not appear.
window.roboticsPortfolio = {
  projects: [
    {
      title: "Autonomous Mobile Robot",
      problem: "Mobile robot navigation.",
      role: "I developed the sensor-fusion and control algorithms.",
      method: "Sensor fusion and control algorithms for navigation.",
      photos: [
        {
          src: "images/Robot_Pic.jpeg",
          alt: "Mobile robot positioned on a taped grid test course",
          caption: "Robot on the grid test course"
        },
        {
          src: "images/Robot_pick.jpeg",
          alt: "Mobile robot with its sensors and embedded electronics",
          caption: "Robot platform and sensors"
        },
        {
          src: "images/Auto%20main%20c.jpeg",
          alt: "Autonomous mobile robot with its embedded electronics and sensors",
          caption: "Autonomous mobile robot"
        },
        {
          src: "images/Auto%202.jpeg",
          alt: "Additional view of the autonomous mobile robot",
          caption: "Robot prototype"
        }
      ]
    },
    {
      title: "PID F1 Formula Car",
      problem: "Regulating the speed of an F1 formula car.",
      role: "I implemented PID speed regulation using embedded electronics.",
      hardware: "Embedded electronics.",
      method: "PID control.",
      photos: [
        {
          src: "images/PID%201.jpeg",
          alt: "PID F1 Formula Car project",
          caption: "PID F1 Formula Car"
        }
      ]
    },
    {
      title: "Custom PCB Design",
      problem: "Designing and testing custom circuit boards.",
      role: "I designed, assembled and tested custom PCBs.",
      method: "Circuit design, board assembly and testing.",
      photos: [
        {
          src: "images/PCB.webp",
          alt: "Custom PCB project graphic showing circuit design, board layout and testing",
          caption: "Custom PCB design and testing"
        }
      ]
    },
    {
      title: "Multistage Satellite Image Understanding",
      problem: "Enhancing satellite images for segmentation and detection.",
      role: "I developed a multistage image-processing pipeline.",
      method: "CLAHE, gamma correction, denoising, deep-learning segmentation and detection.",
      photos: [
        {
          src: "images/satelite.PNG",
          alt: "Satellite image understanding pipeline with image enhancement, segmentation and detection stages",
          caption: "Satellite image understanding pipeline"
        }
      ]
    },
    {
      title: "Campus AI Guide",
      problem: "Connecting natural-language requests to campus routes.",
      role: "I built an intent-classification guide with route planning.",
      method: "TF-IDF intent classification and A* path planning.",
      photos: [
        {
          src: "images/Campus_AI.jpeg",
          alt: "Campus AI Guide infographic showing intent classification and A* campus route planning",
          caption: "Campus AI Guide system overview"
        }
      ]
    }
  ],
  videos: [
    {
      title: "Mobile robot / grid-course run",
      src: "images/Practice.mp4",
      poster: "images/practice-poster.webp",
      caption: "A mobile robot moving through a taped grid course."
    },
    {
      title: "Mobile robot / test-course run",
      src: "images/Practice_2.mp4",
      poster: "images/practice-2-poster.webp",
      caption: "Close view of the robot on the marked test course."
    },
    {
      title: "Mobile robot / setup",
      src: "images/Practice_start.mp4",
      poster: "images/practice-start-poster.webp",
      caption: "Preparing the robot on the marked test course."
    },
    {
      title: "Robot / grid-course run",
      src: "images/Video_robot.mp4",
      poster: "images/video-robot-poster.webp",
      caption: "A robot moving across a marked grid course."
    }
  ],
  competitions: [
    {
      name: "NERC",
      position: "Winner — Modular category; winning team",
      description: "I competed at NERC twice. I won the Modular category in my first edition; my team won in the second.",
      photos: [
        {
          src: "images/Winner%20trophy.jpeg",
          alt: "NERC 25 robotics competition trophy"
        },
        {
          src: "images/nerc-winner.webp",
          alt: "Asad Ali holding the NERC 25 trophy",
          caption: "Competition recognition"
        }
      ]
    },
    {
      name: "TIF 25 / Battlebots",
      position: "Top 5 finish",
      description: "I competed in the Battlebots event at TIF 25 and finished among the top five teams.",
      photos: [
        {
          src: "images/with_R.jpeg",
          alt: "Asad Ali holding a battle robot at the TIF 25 Battlebots event",
          caption: "TIF 25 / Battlebots"
        }
      ]
    },
    {
      name: "NAMAL",
      position: "Top 10 finish",
      description: "My team and I competed at NAMAL and placed among the top ten.",
      photos: [
        {
          src: "images/Team.jpeg",
          alt: "Asad Ali and teammates holding a robot outside the NAMAL building",
          caption: "At NAMAL with the team and robot"
        }
      ]
    },
    {
      name: "CanSat",
      position: "Selected team",
      description: "Our team was selected from multiple teams to take part in the CanSat competition.",
      photos: [
        {
          src: "images/Cansat%20%281%29.jpeg",
          alt: "CanSat prototype with stacked circular boards and electronic components",
          caption: "CanSat prototype"
        },
        {
          src: "images/with_cansat.jpeg",
          alt: "Asad Ali inspecting a CanSat device at a project display",
          caption: "Inspecting the CanSat"
        }
      ]
    }
  ],
  awards: [],
  // Add your robot photos to robotics/images and list them here; the gallery stays hidden while empty.
  robotPhotos: [
    {
      src: "images/competetion_time.jpeg",
      alt: "Asad Ali carrying a container marked Team Witch Car at an event",
      caption: "Witch Car team / event day"
    },
    {
      src: "images/Compete_R.jpeg",
      alt: "Asad Ali holding a small wheeled robot at an indoor robotics event",
      caption: "Robot at a competition"
    },
    {
      src: "images/Picr_R.jpeg",
      alt: "Asad Ali working on a sensor-equipped mobile robot beside a laptop",
      caption: "Working on the mobile robot"
    },
    {
      src: "images/with_Robot.jpeg",
      alt: "Asad Ali holding a sensor-equipped mobile robot prototype",
      caption: "Mobile robot prototype"
    }
  ]
};

// Video example: { title: "Robot navigation demo", youtubeId: "VIDEO_ID", caption: "Short description." }
// Local video example: { title: "Grid-course run", src: "images/Practice.mp4", poster: "images/practice-poster.webp", caption: "Short description." }
// Competition example: { year: "YEAR", name: "Event name", position: "Position", certificate: { src: "path/to/certificate.jpg", alt: "Certificate description" } }
// Award example: { year: "YEAR", name: "Award name", organization: "Organization", certificate: { src: "path/to/certificate.jpg", alt: "Certificate description" } }
// Robot photo example: { src: "images/me-with-robot.jpg", alt: "Asad Ali beside the mobile robot", caption: "Robot build session" }
