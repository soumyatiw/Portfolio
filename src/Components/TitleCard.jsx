import Star from './Star.jsx'

export default function TitleCard({ title, light = false }) {
  return (
    <div className="title-row">
      <h2 className={light ? 'leaf leaf-blush' : 'leaf'}>{title}</h2>
      <Star />
    </div>
  )
}
