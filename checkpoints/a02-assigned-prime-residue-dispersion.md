# A02 checkpoint — assigned-prime nonzero residue dispersion

## CLAIM — PROVED

For one genuine first-prime / exact-level color cell \((p,t)\), map every
record to its A03 quadratic pair-potential point

\[
(A,B)\in\mathbf F_p^2.
\]

A03 gives

\[
W_\square=-(\Delta A)(\Delta B).
\]

A02's feature-bucket theorem gives, for each coordinate residue,

\[
\max_\alpha \#\{A=\alpha\},
\quad
\max_\beta \#\{B=\beta\}
\ll M^\eta n.
\]

If the color cell contains \(m\) records, then every nonzero assigned-prime
centered residue satisfies

\[
\boxed{
N_{p,t}(\rho)
\ll
M^{\eta/2}n^{1/2}m^{3/2},
\qquad
\rho\in\mathbf F_p^\times.
}
\]

The proof is a weighted translated-hyperbola incidence argument: two distinct
curves

\[
(X-a)(Y-b)=c
\]

meet in at most two points, and weighted Cauchy yields
\(N_c^2\le3Lm^3\).

The zero-product branch satisfies

\[
N_{p,t}(0)\ll M^\eta n\,m.
\]

Hence a cell with \(m\gg M^\eta n\) occupies at least

\[
\gg M^{-\eta/2}\sqrt{m/n}
\]

nonzero centered residues modulo its **actual assigned prime**.

## FIXED-RATIO CONSEQUENCE

The colored same-level transfer gives

\[
T_{\rm col}
=\sum_{p,t}m_{p,t}^2
\ge n^{5+\delta/2-o(1)},
\qquad
\sum_{p,t}m_{p,t}\ll n^{4+o(1)}.
\]

After discarding a power-smaller part of \(T_{\rm col}\), every retained color
cell has

\[
m_{p,t}\ge n^{1+\delta/2-\varepsilon}.
\]

Therefore, for arbitrary fixed \(\varepsilon>0\),

\[
\boxed{
\#\operatorname{supp}_{\mathbf F_p^\times}(W_\square)
\ge n^{\delta/4-\varepsilon-o(1)}
}
\]

on every retained power-scale cell.

Equivalently the assigned-prime modular support is
\(n^{\delta/4-o(1)}\) at exponent scale.

Moreover an independently selected menu of at most

\[
n^{\delta/4-2\varepsilon}
\]

residues per retained \((p,t)\) cell captures only an
\(n^{-\varepsilon+o(1)}\) fraction of the colored pair mass.

## IMPACT

The live A02/A03 blocker was that many broad exact centered values might still
collapse to a tiny nonzero residue set modulo their own prime colors.

That is now impossible: bounded, subpower, and small positive-power residue
menus are all ruled out on the power-scale colored cells.

The scalar fifth-scale theorem remains OPEN because
\(p=n^{2-o(1)}\), while the forced residue support is only
\(n^{\delta/4-o(1)}\).

## FILES

- \`notes/a02-assigned-prime-hyperbola-incidence.md\`
- \`experiments/a02_assigned_prime_hyperbola_checks.py\`

## NEXT

Exploit the new \(n^{\delta/4-o(1)}\) assigned-prime residue dispersion with
signs / cross-color orthogonality.  Highest-value interfaces:

1. A01's signed/cofactor determinant estimate;
2. A03's residue-energy sum
   \(\sum_{p,t,\rho}N_{p,t}(\rho)^2\);
3. any improvement of the feature-bucket scale \(M^\eta n\) from the smooth
   first-prime score-cubic geometry.
