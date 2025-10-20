export default function FormInput({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-sm mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-cloudBlue-700"
      />
    </div>
  )
}


