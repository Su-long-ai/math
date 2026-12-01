# A02 checkpoint — natural record coordinates

**CLAIM — PROVED.** For one pure-cubic \(+--+\) record define
\[
\Sigma=x+y+z+w,\quad
\Tau=x^2+y^2+z^2+w^2,
\]
besides the signed defects \(h,q,t\).  Then

\[
8t=-h^3-3h\Sigma^2+6h\Tau+6q\Sigma,
\]
and the four labels
\[
(\Sigma,h,\Tau,q)
\]
determine the two unordered root pairs, hence the ordered record with
multiplicity at most four.

For two records on the same scalar level, put
\[
u=\Delta\Sigma,\ v=\Delta h,\ z=\Delta\Tau,\ y=\Delta q,\ 
\omega=\Delta\Omega.
\]
Their cross-switched mixed resultant satisfies
\[
96\Delta_\square R
=
(v^2-u^2)(24h^2+24hv+u^2+7v^2)
+16u\omega+12(y^2-z^2).
\]

There is also a new fourth-scale collision estimate:
\[
\boxed{
\sum_{t,\Sigma,\Tau}\mu_{t,\Sigma,\Tau}^2
\ll_\eta M^\eta n^4.
}
\]
Therefore every fixed exact shift
\[
(\Delta\Sigma,\Delta\Tau)=(u,z)
\]
costs \(O(M^\eta n^4)\) same-level pairs, and any \(J\)-shift menu costs
\(O(JM^\eta n^4)\).

**IMPACT.** The four-root problem can be represented by a cubic hypersurface
in natural record coordinates, with essentially injective
\((t,\Sigma,\Tau)\) collision statistics.  Off the already-paid
\(p\mid\Delta\Sigma\) branch, the mixed resultant recovers
\(\Delta\Omega\bmod p\) explicitly.

**OBSTRUCTION.** A fixed mixed-resultant residue modulo \(p\) still permits
broad \((\Delta h,\Delta q,\Delta\Tau)\) variation.  The fourth-scale shift
budget alone does not yet force an \(O(n)\)-size
\((\Delta\Sigma,\Delta\Tau)\) menu.

**FILES.**
- \`notes/a02-natural-record-coordinates.md\`
- \`experiments/a02_natural_record_coordinates.py\`

**NEXT.** Attack the broad modular fibre in these coordinates.  Either force
an \(O(n)\)-size shift menu from the first-prime/Type-II constraints, or
construct an exact obstruction showing that broad shifts can concentrate on
one mixed-resultant residue.
