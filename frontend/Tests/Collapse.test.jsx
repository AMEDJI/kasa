import { render, screen, fireEvent } from '@testing-library/react'
import Collapse from '../src/components/Collapse/Collapse'

test('fermé par défaut puis ouvert après clic', () => {
    render(<Collapse title="Description" content="Texte" />)
    const btn = screen.getByRole('button', { name: /description/i })
    expect(screen.queryByText('Texte')).not.toBeInTheDocument()
    fireEvent.click(btn)
    expect(screen.getByText('Texte')).toBeInTheDocument()
})
