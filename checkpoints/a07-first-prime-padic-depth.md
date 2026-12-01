# Checkpoint: the first-prime primitive determinant has only three p-adic depths

**A07 status: PROVED conditional first-prime reduction; full fixed-level target
remains OPEN.**

On the A02-cleaned genuine first-prime branch,
\[
D=s_0a_0-r_0b_0=\tau/(gh)\ne0,
\]
with
\[
p=M^{1-o(1)},\qquad
p\mid D,\qquad
p\nmid gh\,s_0r_0a_0b_0.
\]

Since \(|D|\ll M^3\),
\[
\boxed{e=v_p(D)=v_p(\tau)\in\{1,2,3\}.}
\]

Moreover
\[
gh\ll M^3/p^e.
\]
Thus depth three has \(gh=M^{o(1)}\), while depth two has
\(gh\le M^{1+o(1)}\).  In particular the depth-three branch has no
polynomial common gcd rescaling.

All entries are \(p\)-units, so the two primitive row slopes have exact
contact depth \(e\):
\[
\frac{s_0}{r_0}\equiv\frac{b_0}{a_0}\pmod{p^e},
\qquad
\not\equiv\pmod{p^{e+1}}.
\]
If \(D=p^eD_*\), then the first nonzero transverse digit is
\[
p^{-e}\left(\frac{s_0}{r_0}-\frac{b_0}{a_0}\right)
\equiv D_*(r_0a_0)^{-1}\pmod p.
\]

After fixing \(g,h\) (only \(M^{o(1)}\) choices on one level), a primitive
lattice count gives, for fixed projective residue \(\lambda\),
\[
\#\{(s_0,r_0):s_0/r_0\equiv\lambda\pmod{p^e}\}
\ll
1+\frac{M^2}{g^2p^e}.
\]
Combining with the existing fixed-pair-sum binary norm completion theorem
and deleting its target-sized homogeneous resonance yields
\[
\boxed{
e\ge2\Longrightarrow m_{\tau,g,h,\lambda}\ll M^\eta.
}
\]

At depth one the bound is only
\[
M^{o(1)}(1+M/g^2).
\]
Hence the only branch where one \(p\)-adic projective slope can itself hide
a power-sized physical fibre is
\[
\boxed{
v_p(\tau)=1,\qquad g\ll M^{1/2+o(1)}.
}
\]

Durable proof:
notes/a07-first-prime-padic-depth.md.

Regression:
experiments/a07_first_prime_padic_depth_checks.py.

**NEXT:** tell A09 to restrict valuation-ring/determinant theorem search to
the depth-one small-\(g\) branch. For \(e=2,3\), the problem is no longer
projective-fibre multiplicity but signed aggregation across near-injective
slopes.
