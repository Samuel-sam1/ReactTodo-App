// import { useState, useEffect } from "react";
// import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Wind } from "lucide-react";

// const WeatherWidget = () => {
//   const [weather, setWeather] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const apiKey = 'b8108492d8bf5039e9a9b93d13037aa8'; // Using your second API key

//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         try {
//           const { latitude, longitude } = position.coords;
//           const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
//           const response = await fetch(url);
          
//           if (!response.ok) {
//             throw new Error("Failed to fetch weather data");
//           }
          
//           const data = await response.json();
//           setWeather(data);
//           setLoading(false);
//         } catch (err) {
//           setError(err.message);
//           setLoading(false);
//         }
//       },
//       (err) => {
//         setError("Failed to get location: " + err.message);
//         setLoading(false);
//       }
//     );
//   }, []);

//   const getWeatherIcon = (iconCode) => {
//     const iconMap = {
//       "01": <Sun className="text-yellow-500" />,
//       "02": <Cloud className="text-gray-400" />,
//       "03": <Cloud className="text-gray-400" />,
//       "04": <Cloud className="text-gray-400" />,
//       "09": <CloudRain className="text-blue-400" />,
//       "10": <CloudRain className="text-blue-400" />,
//       "11": <CloudLightning className="text-purple-500" />,
//       "13": <CloudSnow className="text-blue-200" />,
//       "50": <Wind className="text-gray-300" />
//     };
    
//     const prefix = iconCode.substring(0, 2);
//     return iconMap[prefix] || <Cloud />;
//   };

//   // Add this before the return statement
// const isGoodWeather = weather && weather.weather && weather.weather[0] && 
//   !["rain", "snow", "thunderstorm"].some(condition => 
//     weather.weather[0].main.toLowerCase().includes(condition)
// );

// // Then in your JSX:
// {isGoodWeather && (
//   <p className="text-sm text-green-600 mt-2">
//     Good weather for your todos!
//   </p>
// )}
// {!isGoodWeather && (
//   <p className="text-sm text-yellow-600 mt-2">
//     Weather might affect outdoor todos
//   </p>
// )}

//   if (loading) {
//     return (
//       <div className="p-4 bg-card rounded-lg shadow animate-pulse">
//         <div className="h-8 bg-secondary rounded w-2/3 mb-2"></div>
//         <div className="h-6 bg-secondary rounded w-1/2"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-4 bg-card rounded-lg shadow">
//         <p className="text-sm text-destructive">Error: {error}</p>
//       </div>
//     );
//   }

//   if (!weather) return null;

//   return (
//     <div className="p-4 bg-card rounded-lg shadow">
//       <div className="flex items-center justify-between">
//         <div>
//           <h3 className="font-medium">Current Weather</h3>
//           <p className="text-sm text-muted-foreground">{weather.name}</p>
//         </div>
//         <div className="flex items-center">
//           {weather.weather && weather.weather[0] && 
//             getWeatherIcon(weather.weather[0].icon)}
//           <span className="text-lg font-bold ml-2">
//             {Math.round(weather.main.temp)}°C
//           </span>
//         </div>
//       </div>
//       <p className="text-sm mt-2">
//         {weather.weather && weather.weather[0] && weather.weather[0].description}
//       </p>
//       <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
//         <div>
//           <span className="text-muted-foreground">Humidity:</span>{" "}
//           <span>{weather.main.humidity}%</span>
//         </div>
//         <div>
//           <span className="text-muted-foreground">Wind:</span>{" "}
//           <span>{Math.round(weather.wind.speed * 3.6)} km/h</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WeatherWidget;
import { useState, useEffect } from "react";
import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Wind } from "lucide-react";

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const apiKey = 'b8108492d8bf5039e9a9b93d13037aa8';

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
          const response = await fetch(url);
          
          if (!response.ok) {
            throw new Error("Failed to fetch weather data");
          }
          
          const data = await response.json();
          setWeather(data);
          setLoading(false);
        } catch (err) {
          setError(err.message);
          setLoading(false);
        }
      },
      (err) => {
        setError("Failed to get location: " + err.message);
        setLoading(false);
      }
    );
  }, []);

  const getWeatherIcon = (iconCode) => {
    const iconMap = {
      "01": <Sun className="text-yellow-500" />,
      "02": <Cloud className="text-gray-400" />,
      "03": <Cloud className="text-gray-400" />,
      "04": <Cloud className="text-gray-400" />,
      "09": <CloudRain className="text-blue-400" />,
      "10": <CloudRain className="text-blue-400" />,
      "11": <CloudLightning className="text-purple-500" />,
      "13": <CloudSnow className="text-blue-200" />,
      "50": <Wind className="text-gray-300" />
    };
    
    const prefix = iconCode.substring(0, 2);
    return iconMap[prefix] || <Cloud />;
  };

  if (loading) {
    return (
      <div className="p-4 bg-card rounded-lg shadow animate-pulse">
        <div className="h-8 bg-secondary rounded w-2/3 mb-2"></div>
        <div className="h-6 bg-secondary rounded w-1/2"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-card rounded-lg shadow">
        <p className="text-sm text-destructive">Error: {error}</p>
      </div>
    );
  }

  if (!weather) return null;

  // Calculate good weather condition before the return
  const isGoodWeather = weather && weather.weather && weather.weather[0] && 
    !["rain", "snow", "thunderstorm"].some(condition => 
      weather.weather[0].main.toLowerCase().includes(condition)
    );

  return (
    <div className="p-4 bg-card rounded-lg shadow">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium">Current Weather</h3>
          <p className="text-sm text-muted-foreground">{weather.name}</p>
        </div>
        <div className="flex items-center">
          {weather.weather && weather.weather[0] && 
            getWeatherIcon(weather.weather[0].icon)}
          <span className="text-lg font-bold ml-2">
            {Math.round(weather.main.temp)}°C
          </span>
        </div>
      </div>
      <p className="text-sm mt-2">
        {weather.weather && weather.weather[0] && weather.weather[0].description}
      </p>
      <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
        <div>
          <span className="text-muted-foreground">Humidity:</span>{" "}
          <span>{weather.main.humidity}%</span>
        </div>
        <div>
          <span className="text-muted-foreground">Wind:</span>{" "}
          <span>{Math.round(weather.wind.speed * 3.6)} km/h</span>
        </div>
      </div>
      {/* Add the weather recommendation here */}
      {isGoodWeather && (
        <p className="text-sm text-green-600 mt-2">
          Good weather for your todos!
        </p>
      )}
      {!isGoodWeather && (
        <p className="text-sm text-yellow-600 mt-2">
          Weather might affect outdoor todos
        </p>
      )}
    </div>
  );
};

export default WeatherWidget;