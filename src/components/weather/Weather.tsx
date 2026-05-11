import { Input } from "@/components/ui/input";
import { FaSearchLocation } from "react-icons/fa";
import { WiSprinkle } from "react-icons/wi";
import { WiNightStormShowers } from "react-icons/wi";
import { WiCloudyGusts } from "react-icons/wi";
import { WiDaySnowWind } from "react-icons/wi";
import { WiDaySunny } from "react-icons/wi";
import { WiThermometer } from "react-icons/wi";
import { SlLocationPin } from "react-icons/sl";
import { FaWind } from "react-icons/fa";
import { useEffect, useState, type ReactNode } from "react";
import { search } from "@/api/apiFunctions";
import type { IWeatherData } from "@/types/type";

function Weather() {
  const [city, setCity] = useState("Kolkata");
  const [error, setError] = useState("");
  const [weatherData, setWeatherData] = useState<IWeatherData | null>(null);

  const getWeatherData = async () => {
    try {
      const data = await search(city, import.meta.env.VITE_OPEN_WEATHER_API!);
      if (data) {
        setWeatherData(data);
        setError("");
      } else {
        setWeatherData(null);
      }
    } catch (error: any) {
      setError(error?.message || "No data found !!");
      setWeatherData(null); // clear old data
    }
  };

  const allIcons: Record<string, ReactNode> = {
    "01d": <WiDaySunny />,
    "01n": <WiDaySunny />,
    "02d": <WiCloudyGusts />,
    "02n": <WiCloudyGusts />,
    "03d": <WiCloudyGusts />,
    "03n": <WiCloudyGusts />,
    "04d": <WiCloudyGusts />,
    "04n": <WiCloudyGusts />,
    "09d": <WiSprinkle />,
    "09n": <WiSprinkle />,
    "10d": <WiSprinkle />,
    "10n": <WiSprinkle />,
    "11d": <WiNightStormShowers />,
    "11n": <WiNightStormShowers />,
    "13d": <WiDaySnowWind />,
    "13n": <WiDaySnowWind />,
  };
  const iconCode = weatherData?.weather[0]?.icon || "01d";

  useEffect(() => {
    getWeatherData();
  }, []);
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div
        className="max-w-3xl w-full mx-auto p-10 mb-4 bg-linear-to-r from-purple-500 via-violet-500
       to-indigo-500 rounded-xl shadow-lg text-white"
      >
        <div className="flex gap-x-4">
          <Input
            type="text"
            placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="text-black bg-white"
          />
          <button
            onClick={getWeatherData}
            className="cursor-pointer bg-gray-100 rounded-full p-2 text-black"
          >
            <FaSearchLocation />
          </button>
        </div>
        {weatherData ? (
          <>
            <div className="mx-auto mt-4 text-center space-y-2">
              <span
                className="flex justify-center items-center text-9xl font-semibold
             text-yellow-300"
              >
                {allIcons[iconCode] || <WiDaySunny />}
              </span>
              <p className="text-4xl">{Math.floor(weatherData?.main.temp)}°c</p>
              <p className="flex justify-center gap-1 items-center">
                <span>
                  <SlLocationPin />
                </span>
                <span className="text-xl">{weatherData.name}</span>
              </p>
            </div>
            <div className="flex justify-between items-center gap-x-6 text-xl mt-4">
              <div className="flex items-center gap-x-2">
                <span className="text-4xl">
                  <WiThermometer />
                </span>

                <div className="flex flex-col leading-tight">
                  <span className="font-semibold">
                    {weatherData.main.humidity}%
                  </span>
                  <span className="text-sm">Humidity</span>
                </div>
              </div>

              <div className="flex items-center gap-x-2">
                <span className="text-2xl">
                  <FaWind />
                </span>

                <div className="flex flex-col leading-tight">
                  <span className="font-semibold">
                    {weatherData.wind.speed} Km/h
                  </span>
                  <span className="text-sm">Wind Speed</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="text-red-400 text-center mt-6">{error}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default Weather;
