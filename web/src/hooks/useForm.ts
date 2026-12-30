import { useState, type ChangeEvent, type FormEvent } from 'react'

type Errors<T> = Partial<Record<keyof T, string>>

type UseFormOptions<T> = {
  initialValues: T
  validate: (values: T) => Errors<T>
  onSubmit: (values: T) => Promise<void>
}

export function useForm<T extends Record<string, string>>({
  initialValues,
  validate,
  onSubmit,
}: UseFormOptions<T>) {
  const [values, setValues] = useState(initialValues)
  const [attempted, setAttempted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string>()

  // Hatalar ilk gönderimden sonra görünür, ardından yazdıkça güncellenir.
  const errors: Errors<T> = attempted ? validate(values) : {}

  const field = (name: keyof T & string) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target
      setValues((current) => ({ ...current, [name]: value }))
    },
  })

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) return

    const form = event.currentTarget
    setAttempted(true)
    setFormError(undefined)

    const found = validate(values)
    const firstInvalid = Object.keys(values).find((name) => found[name])
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setSubmitting(true)
    try {
      await onSubmit(values)
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'Bir sorun oluştu. Tekrar dene.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return { field, handleSubmit, submitting, formError }
}
