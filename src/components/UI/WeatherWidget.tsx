import { useQuery } from '@tanstack/react-query';

const ONE_HOUR_MS = 60 * 60 * 1000;

const WMO_CODES: Record<number, { label: string; icon: string }> = {
  0: { label: "Despejado", icon: "☀️" },
  1: { label: "Mayormente despejado", icon: "🌤️" },
  2: { label: "Parcialmente nublado", icon: "⛅" },
  3: { label: "Nublado", icon: "☁️" },
  45: { label: "Niebla", icon: "🌫️" },
  48: { label: "Niebla con escarcha", icon: "🌫️" },
  51: { label: "Llovizna ligera", icon: "🌦️" },
  53: { label: "Llovizna moderada", icon: "🌦️" },
  55: { label: "Llovizna densa", icon: "🌧️" },
  61: { label: "Lluvia leve", icon: "🌦️" },
  63: { label: "Lluvia moderada", icon: "🌧️" },
  65: { label: "Lluvia fuerte", icon: "🌧️" },
  71: { label: "Nieve leve", icon: "🌨️" },
  73: { label: "Nieve moderada", icon: "🌨️" },
  75: { label: "Nieve fuerte", icon: "❄️" },
  80: { label: "Chubascos leves", icon: "🌦️" },
  81: { label: "Chubascos moderados", icon: "🌧️" },
  82: { label: "Chubascos fuertes", icon: "⛈️" },
  95: { label: "Tormenta eléctrica", icon: "⛈️" },
  96: { label: "Tormenta con granizo leve", icon: "⛈️" },
  99: { label: "Tormenta con granizo fuerte", icon: "⛈️" },
};


async function getWeather() {
  const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=-34.8167&longitude=-58.4667&current=temperature_2m,weather_code&timezone=America/Argentina/Buenos_Aires")
    .then((response) => response.json())

  return response;
}

const WeatherWidget = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['weather'],
        queryFn: getWeather,
        staleTime: ONE_HOUR_MS,
        refetchInterval: ONE_HOUR_MS,
    });

    return (
        <div className="weather-widget min-h-10 absolute bottom-5 left-5 flex flex-col justify-center">
            {isLoading && <p className='text-sm font-semibold'>Cargando...</p>}
            {error && <p className='text-sm font-semibold'>Error al cargar el clima</p>}
            {data && (  
                <div>
                    <span className='block text-sm font-semibold'>Monte Grande, Buenos Aires, Argentina</span>
                    <div className='text-sm font-semibold'>{Math.round(data.current.temperature_2m)}°C | {WMO_CODES[data.current.weather_code]?.label} {WMO_CODES[data.current.weather_code]?.icon}</div>
                </div>
            )}
        </div>
    )   
}

export default WeatherWidget