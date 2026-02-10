import CarForm from './CarForm'

type FormProps = {
  title: string
  name: string
  color: string
  submitLabel: string
  disabled: boolean
  submitDisabled: boolean
  error: string | null
  maxLength: number
  onNameChange: (value: string) => void
  onColorChange: (value: string) => void
  onSubmit: () => void
}

type GarageFormsProps = {
  createForm: FormProps
  editForm: FormProps
}

const GarageForms = ({ createForm, editForm }: GarageFormsProps) => (
  <div className="garage-controls">
    <CarForm {...createForm} />
    <CarForm {...editForm} />
  </div>
)

export default GarageForms
