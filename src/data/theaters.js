export const cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"];

export const theaters = {
  "Mumbai": [
    {
      id: 1,
      name: "PVR Phoenix Marketcity",
      distance: "2.3 km",
      address: "Phoenix Marketcity, Kurla, Mumbai",
      screens: [
        {
          id: 1,
          type: "IMAX",
          showtimes: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM", "11:59 PM"]
        },
        {
          id: 2,
          type: "4DX",
          showtimes: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"]
        },
        {
          id: 3,
          type: "Dolby",
          showtimes: ["9:30 AM", "12:45 PM", "4:15 PM", "7:30 PM", "10:45 PM"]
        },
        {
          id: 4,
          type: "Standard",
          showtimes: ["10:15 AM", "1:00 PM", "3:45 PM", "6:30 PM", "9:15 PM"]
        }
      ]
    },
    {
      id: 2,
      name: "INOX Nariman Point",
      distance: "5.1 km",
      address: "Nariman Point, Mumbai",
      screens: [
        {
          id: 5,
          type: "IMAX",
          showtimes: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"]
        },
        {
          id: 6,
          type: "Standard",
          showtimes: ["10:00 AM", "12:30 PM", "3:00 PM", "5:30 PM", "8:00 PM", "10:30 PM"]
        }
      ]
    },
    {
      id: 3,
      name: "Cinepolis Bandra",
      distance: "3.8 km",
      address: "Linking Road, Bandra, Mumbai",
      screens: [
        {
          id: 7,
          type: "4DX",
          showtimes: ["12:00 PM", "3:30 PM", "7:00 PM", "10:30 PM"]
        },
        {
          id: 8,
          type: "Dolby",
          showtimes: ["10:30 AM", "1:45 PM", "5:00 PM", "8:15 PM", "11:30 PM"]
        },
        {
          id: 9,
          type: "Standard",
          showtimes: ["9:45 AM", "12:15 PM", "2:45 PM", "5:15 PM", "7:45 PM", "10:15 PM"]
        }
      ]
    }
  ],
  "Delhi": [
    {
      id: 4,
      name: "PVR Select Citywalk",
      distance: "1.2 km",
      address: "Select Citywalk, Saket, New Delhi",
      screens: [
        {
          id: 10,
          type: "IMAX",
          showtimes: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM", "11:59 PM"]
        },
        {
          id: 11,
          type: "4DX",
          showtimes: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"]
        },
        {
          id: 12,
          type: "Standard",
          showtimes: ["10:15 AM", "1:00 PM", "3:45 PM", "6:30 PM", "9:15 PM"]
        }
      ]
    },
    {
      id: 5,
      name: "INOX Nehru Place",
      distance: "4.5 km",
      address: "Nehru Place, New Delhi",
      screens: [
        {
          id: 13,
          type: "Dolby",
          showtimes: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"]
        },
        {
          id: 14,
          type: "Standard",
          showtimes: ["10:00 AM", "12:30 PM", "3:00 PM", "5:30 PM", "8:00 PM", "10:30 PM"]
        }
      ]
    }
  ],
  "Bangalore": [
    {
      id: 6,
      name: "PVR Orion Mall",
      distance: "2.8 km",
      address: "Orion Mall, Brigade Gateway, Bangalore",
      screens: [
        {
          id: 15,
          type: "IMAX",
          showtimes: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"]
        },
        {
          id: 16,
          type: "4DX",
          showtimes: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"]
        },
        {
          id: 17,
          type: "Standard",
          showtimes: ["10:00 AM", "12:45 PM", "3:30 PM", "6:15 PM", "9:00 PM"]
        }
      ]
    },
    {
      id: 7,
      name: "INOX Lido Mall",
      distance: "3.2 km",
      address: "Lido Mall, Ulsoor, Bangalore",
      screens: [
        {
          id: 18,
          type: "Dolby",
          showtimes: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"]
        },
        {
          id: 19,
          type: "Standard",
          showtimes: ["10:15 AM", "1:00 PM", "3:45 PM", "6:30 PM", "9:15 PM"]
        }
      ]
    }
  ],
  "Chennai": [
    {
      id: 8,
      name: "PVR Ampa Skywalk",
      distance: "1.5 km",
      address: "Ampa Skywalk Mall, Aminjikarai, Chennai",
      screens: [
        {
          id: 20,
          type: "IMAX",
          showtimes: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM"]
        },
        {
          id: 21,
          type: "Standard",
          showtimes: ["10:30 AM", "1:15 PM", "4:00 PM", "6:45 PM", "9:30 PM"]
        }
      ]
    },
    {
      id: 9,
      name: "INOX Express Avenue",
      distance: "3.6 km",
      address: "Express Avenue, Royapettah, Chennai",
      screens: [
        {
          id: 22,
          type: "4DX",
          showtimes: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"]
        },
        {
          id: 23,
          type: "Dolby",
          showtimes: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"]
        }
      ]
    }
  ],
  "Kolkata": [
    {
      id: 10,
      name: "PVR South City Mall",
      distance: "2.1 km",
      address: "South City Mall, Prince Anwar Shah Road, Kolkata",
      screens: [
        {
          id: 24,
          type: "IMAX",
          showtimes: ["10:15 AM", "1:45 PM", "5:15 PM", "8:45 PM"]
        },
        {
          id: 25,
          type: "Standard",
          showtimes: ["10:00 AM", "12:30 PM", "3:00 PM", "5:30 PM", "8:00 PM", "10:30 PM"]
        }
      ]
    },
    {
      id: 11,
      name: "INOX Quest Mall",
      distance: "4.2 km",
      address: "Quest Mall, Rajarhat, Kolkata",
      screens: [
        {
          id: 26,
          type: "4DX",
          showtimes: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"]
        },
        {
          id: 27,
          type: "Dolby",
          showtimes: ["10:30 AM", "1:45 PM", "5:00 PM", "8:15 PM"]
        }
      ]
    }
  ],
  "Hyderabad": [
    {
      id: 12,
      name: "PVR Hyderabad Central",
      distance: "1.8 km",
      address: "Hyderabad Central, Punjagutta, Hyderabad",
      screens: [
        {
          id: 28,
          type: "IMAX",
          showtimes: ["10:00 AM", "1:30 PM", "5:00 PM", "8:30 PM", "11:59 PM"]
        },
        {
          id: 29,
          type: "4DX",
          showtimes: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"]
        }
      ]
    },
    {
      id: 13,
      name: "INOX GVK One",
      distance: "3.4 km",
      address: "GVK One Mall, Banjara Hills, Hyderabad",
      screens: [
        {
          id: 30,
          type: "Dolby",
          showtimes: ["10:45 AM", "2:15 PM", "5:45 PM", "9:15 PM"]
        },
        {
          id: 31,
          type: "Standard",
          showtimes: ["10:15 AM", "1:00 PM", "3:45 PM", "6:30 PM", "9:15 PM"]
        }
      ]
    }
  ],
  "Pune": [
    {
      id: 14,
      name: "PVR Seasons Mall",
      distance: "2.5 km",
      address: "Seasons Mall, Magarpatta, Pune",
      screens: [
        {
          id: 32,
          type: "IMAX",
          showtimes: ["10:30 AM", "2:00 PM", "5:30 PM", "9:00 PM"]
        },
        {
          id: 33,
          type: "Standard",
          showtimes: ["10:00 AM", "12:45 PM", "3:30 PM", "6:15 PM", "9:00 PM"]
        }
      ]
    },
    {
      id: 15,
      name: "INOX Phoenix Marketcity",
      distance: "1.9 km",
      address: "Phoenix Marketcity, Viman Nagar, Pune",
      screens: [
        {
          id: 34,
          type: "4DX",
          showtimes: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"]
        },
        {
          id: 35,
          type: "Dolby",
          showtimes: ["10:15 AM", "1:30 PM", "4:45 PM", "8:00 PM", "11:15 PM"]
        }
      ]
    }
  ],
  "Ahmedabad": [
    {
      id: 16,
      name: "PVR Ahmedabad One",
      distance: "3.1 km",
      address: "Ahmedabad One Mall, Vastrapur, Ahmedabad",
      screens: [
        {
          id: 36,
          type: "IMAX",
          showtimes: ["10:15 AM", "1:45 PM", "5:15 PM", "8:45 PM"]
        },
        {
          id: 37,
          type: "Standard",
          showtimes: ["10:00 AM", "12:30 PM", "3:00 PM", "5:30 PM", "8:00 PM", "10:30 PM"]
        }
      ]
    },
    {
      id: 17,
      name: "INOx Himalaya Mall",
      distance: "4.8 km",
      address: "Himalaya Mall, Gurukul Road, Ahmedabad",
      screens: [
        {
          id: 38,
          type: "4DX",
          showtimes: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"]
        },
        {
          id: 39,
          type: "Dolby",
          showtimes: ["10:30 AM", "1:45 PM", "5:00 PM", "8:15 PM"]
        }
      ]
    }
  ]
};

export const getTheatersByCity = (city) => {
  return theaters[city] || [];
};

export const getTheaterById = (id) => {
  for (const city in theaters) {
    const theater = theaters[city].find(t => t.id === parseInt(id));
    if (theater) return theater;
  }
  return null;
};

export const getScreenById = (theaterId, screenId) => {
  const theater = getTheaterById(theaterId);
  if (theater) {
    return theater.screens.find(s => s.id === parseInt(screenId));
  }
  return null;
};
