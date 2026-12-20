import { expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import { enUS } from 'date-fns/locale'
import { Calendar } from '@/components/ui/calendar'
import { renderWithProviders } from '@/test/utils'

it('shows Monday first and keeps weekend dates under Saturday and Sunday', async () => {
  const onSelect = vi.fn()
  const { user } = renderWithProviders(
    <Calendar defaultMonth={new Date(2026, 11, 1)} locale={enUS} onSelect={onSelect} />,
  )

  const headings = screen.getAllByText(/^(Mo|Tu|We|Th|Fr|Sa|Su)$/)
  expect(headings.map((heading) => heading.textContent)).toEqual([
    'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su',
  ])
  const days = screen.getAllByRole('button', { pressed: false })
  expect(days.slice(0, 7).map((day) => day.textContent)).toEqual([
    '30', '1', '2', '3', '4', '5', '6',
  ])
  expect(days.slice(-7).map((day) => day.textContent)).toEqual([
    '28', '29', '30', '31', '1', '2', '3',
  ])
  await user.click(days[6])
  expect(onSelect).toHaveBeenCalledWith(new Date(2026, 11, 6))
})
