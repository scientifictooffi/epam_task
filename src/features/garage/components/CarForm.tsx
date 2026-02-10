import type { ChangeEvent, FormEvent } from 'react'

type CarFormProps = {
  title: string
  name: string
  color: string
  submitLabel: string
  disabled?: boolean
  submitDisabled?: boolean
  error?: string | null
  maxLength?: number
  onNameChange: (value: string) => void
  onColorChange: (value: string) => void
  onSubmit: () => void
}

const CarForm = ({
  title,
  name,
  color,
  submitLabel,
  disabled = false,
  submitDisabled = false,
  error = null,
  maxLength,
  onNameChange,
  onColorChange,
  onSubmit,
}: CarFormProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    onNameChange(event.target.value)
  }

  const handleColorChange = (event: ChangeEvent<HTMLInputElement>) => {
    onColorChange(event.target.value)
  }

  return (
    <form className="car-form" onSubmit={handleSubmit}>
      <h2 className="car-form__title">{title}</h2>
      <div className="car-form__fields">
        <input
          className="car-form__input"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Car name"
          disabled={disabled}
          maxLength={maxLength}
        />
        <input
          className="car-form__color"
          type="color"
          value={color}
          onChange={handleColorChange}
          disabled={disabled}
        />
        <button
          className="car-form__button"
          type="submit"
          disabled={disabled || submitDisabled}
        >
          {submitLabel}
        </button>
      </div>
      {error && <p className="car-form__error">{error}</p>}
    </form>
  )
}

export default CarForm
