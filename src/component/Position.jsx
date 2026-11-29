import {
  CircleMarker,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  Tooltip,
} from "react-leaflet";

const SCHOOL_LOCATION = [6.44533, 3.66588];
const DIRECTIONS_URL = "https://www.google.com/maps/search/?api=1&query=6.44533%2C3.66588";

const Position = () => {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg" aria-label="Kenfat Schools location">
      <MapContainer
        center={SCHOOL_LOCATION}
        zoom={15}
        minZoom={5}
        maxZoom={19}
        scrollWheelZoom={false}
        keyboard
        aria-label="Interactive map showing the location of Kenfat Schools in Labora, Ibeju-Lekki, Lagos"
        style={{ height: "340px", width: "100%" }}
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          updateWhenIdle
          keepBuffer={2}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
        />

        <CircleMarker
          center={SCHOOL_LOCATION}
          radius={17}
          pathOptions={{
            color: "#92400e",
            weight: 3,
            fillColor: "#facc15",
            fillOpacity: 0.28,
          }}
        />

        <Marker position={SCHOOL_LOCATION} keyboard riseOnHover>
          <Tooltip>Kenfat Schools</Tooltip>
          <Popup>
            <div className="min-w-44 space-y-2">
              <h2 className="font-black uppercase text-amber-900">Kenfat Schools</h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Primary and Secondary School, Labora, Ibeju-Lekki, Lagos, Nigeria.
              </p>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex font-bold text-indigo-700 underline"
              >
                Get directions
              </a>
            </div>
          </Popup>
        </Marker>
      </MapContainer>

      <div className="flex flex-col gap-2 border-t border-slate-100 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-600">
          1 Ahmed Street, Labora, Ibeju-Lekki, Lagos, Nigeria.
        </p>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-indigo-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-indigo-800 focus-visible:outline-offset-4"
        >
          Open directions
        </a>
      </div>
    </section>
  );
};

export default Position;
