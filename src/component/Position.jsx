
import { CircleMarker, MapContainer,Marker,Popup,TileLayer, Tooltip } from "react-leaflet"
const Position = () => {
  return (
    <MapContainer
      center={[6.44533, 3.66588]}
      zoom={13}
      scrollWheelZoom={true}
      style={{
        height: "300px",
        width: "100%",
        overflow: "hiddeen",
        borderRadius: "40px",
        marginBlock: "auto"
      }}
    >
      {/* //https://tile.openstreetmap.org/{z}/{x}/{y}.png */}
      {/* https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png */}
      {/* https://{s}://{z}/{x}/{y}{r}.png */}
      <TileLayer
        attributtion="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png "
      ></TileLayer>
      <CircleMarker
        center={[6.44533, 3.66588]}
        radius={13}
        pathOptions={{color: "brown"}}
      />
      <Marker position={[6.44533, 3.66588]}>
        <Tooltip>Kenfat Schools</Tooltip>
        <Popup>
          <h2 className="text-amber-900 -mb-4 uppercase font-black ">
            kenfat schools
          </h2>
          <p className="border-t border-t-slate-300 bg-amber-50 uppercase w-full mx-auto py-auto font-bold font-['inter',sans] ">
            Kenfat Primary & secondary Schools.
          </p>
        </Popup>
      </Marker>
    </MapContainer>
  );
}

export default Position