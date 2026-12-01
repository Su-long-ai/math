# A02 checkpoint — generic dual-hyperbola scaling has fibre at most four

## CLAIM — PROVED

Center the quadratic potential:

\[
\Psi(u)=3a\phi(u)+b^2=(3au+b)^2.
\]

Under the dual-frequency scaling

\[
(r',s')=(\lambda r,\lambda^{-1}s),
\]

two chords \((y+j,y)\), \((y'+k,y')\) can match their endpoint potentials
only if

\[
\Psi(y+j)=\lambda\Psi(y'+k),\qquad
\Psi(y')=\lambda\Psi(y).
\]

After
\(X=3ay+b\), \(Y=3ay'+b\), \(J=3aj\), \(K=3ak\), and
\(\mu^2=\lambda\), the system is

\[
Y=\varepsilon\mu X,
\qquad
(1-\delta\varepsilon\lambda)X=\delta\mu K-J.
\]

Consequently:

\[
\boxed{\lambda\ne\pm1\Longrightarrow \text{at most four solutions}.}
\]

A positive-dimensional fibre is possible only for

\[
\lambda=1,\quad j^2=k^2,
\]

or

\[
\lambda=-1,\quad j^2=-k^2.
\]

Thus the generic dual-hyperbola scaling geometry is already finite-fibre.
The only long Gram interactions are diagonal/opposite gaps and, when
\(-1\) is square, two quarter-turn gap directions.

## IMPACT

The remaining signed problem is no longer a generic Kloosterman geometry
problem.  It is a row-normalized exceptional-direction problem.

## FILES

- \`notes/a02-scaled-potential-gram-classification.md\`
- \`experiments/a02_scaled_potential_gram.py\`

## NEXT

Pay the three exceptional scaling families using existing cross-sign /
bounded-direction / shared-root tools.  Then re-run the row-coupled Mellin
energy with only bounded-fibre generic scalings.
