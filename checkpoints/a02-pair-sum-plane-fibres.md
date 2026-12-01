# A02 checkpoint — pair-sum plane is the only superlinear fixed-level freedom

## CLAIM — PROVED

For a depressed cubic \(f(u)=u^3+\kappa u\), fixed nonzero level \(\tau\),
pair sums
\[
s=x+w,\qquad r=y+z
\]
and internal differences \(u=x-w,\ v=y-z\) satisfy
\[
3su^2-3rv^2
=
4\tau-s(s^2+4\kappa)+r(r^2+4\kappa).
\]

If the right side is nonzero, the uniform binary quadratic norm estimate
gives only
\[
M^{o(1)}
\]
physical completions for fixed \((\tau,s,r)\).

If it vanishes, then
\[
4\tau=(s-r)(s^2+sr+r^2+4\kappa).
\]
Hence \(s-r\mid4\tau\), each divisor gives at most two \((s,r)\), and the
entire resonant pair-sum menu is \(M^{o(1)}\).  Each such fibre has at most
\(2n\) physical records, so the complete zero-norm sector costs
\[
M^{o(1)}n.
\]

Therefore
\[
m_\tau
\ll
M^{o(1)}\bigl(n+|\mathcal P_\tau|\bigr),
\]
where \(\mathcal P_\tau\) is the nonresonant realized \((s,r)\)-support.

A superlinear bad level (or superlinear active-row witness family) thus
forces a superlinear number of distinct nonresonant pair-sum pairs.

## IMPACT

The live first-prime determinant problem can now be projected to the
\((s,r)\)-plane with divisor-sized internal fibres.  The only exceptional
zero-norm curve is already target-sized.

## FILES

- \`notes/a02-pair-sum-plane-fibres.md\`
- \`experiments/a02_pair_sum_plane_fibres.py\`

## NEXT

Count the large nonresonant \((s,r)\)-support under the rank-one-mod-\(p\)
primitive determinant condition from
\`a02-first-prime-reduced-determinant.md\`.
