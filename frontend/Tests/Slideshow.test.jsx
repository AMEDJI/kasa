import { render, screen, fireEvent } from '@testing-library/react'
import Slideshow from '../src/components/Slideshow/Slideshow'

const pics = ['/1.jpg', '/2.jpg', '/3.jpg']

test('compteur et boucle', () => {
    render(<Slideshow pictures={pics} />)
    expect(screen.getByText('1 / 3')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /suivante/i }))
    expect(screen.getByText('2 / 3')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /précédente/i }))
    expect(screen.getByText('1 / 3')).toBeInTheDocument()
})
