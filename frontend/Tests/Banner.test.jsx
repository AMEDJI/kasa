import { render, screen } from '@testing-library/react'
import Banner from '../src/components/Banner/Banner'

test('affiche le titre si fourni', () => {
    render(<Banner image="/img.jpg" title="Chez vous" />)
    expect(screen.getByText(/chez vous/i)).toBeInTheDocument()
    expect(screen.getByRole('img')).toHaveAttribute('src', '/img.jpg')
})

test("n'affiche pas de titre s'il est absent", () => {
    render(<Banner image="/img.jpg" />)
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
})
