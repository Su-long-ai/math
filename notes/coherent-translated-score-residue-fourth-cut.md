# A coherent score-residue cut, with its exact common-score barrier

This is an aggregate consequence of the
[translated score-conductor estimate](noncritical-cubic-large-score-conductor-fourth.md).
A large independent modulus can remove all **coherently
matched** residue classes at once. It does not remove pairs
of squares at a common exact score if their two classes have
no bounded-degree coupling.

Keep the fixed cubic \(f\) with \(\Delta\ne0\), actual light
\((p,q,i,j)\)-bank, \(M\asymp n^2\), \(Q=n^{1/2+\beta}\)
and \(0\le\beta<1/6\) as there. In a given bank choose one
integer \(d\), coprime to \(q\), independent of the real phase,
\[
                d\ge d_*=n^{12/5-\omega},
                \qquad 0\le\omega\le1/10 .
\]
The modulus may vary with the named bank. For each residue
\(r\bmod d\) let \(G_r\) retain all actual chord scores in
that class, with any true weights in \([0,1]\), and let \(W\)
be the total raw weighted mass of the bank. Then
\[
       \boxed{\ \sum_{r\bmod d}\|G_r\|_4^4
                      \ll M^\eta n^{2+5\omega/4} W.\ }      \tag{1}
\]

Indeed, at each \(r\) take the divisor pieces \(c,\rho\)
from the translated-conductor proof. Write \(s=c\rho\)
and \(W_{r,c,\rho}\) for the actual weight of this piece.
The true pitch bounds give
\[
 N\ll M^\eta(1+M/(q s)),\qquad
 K\ll M^\eta(1+Ms/d),\qquad
 W_{r,c,\rho}\ll M^\eta(n/P)(1+M\sqrt s/(q d^{3/4})).
\]
The weighted fourth is bounded either by \(M^\eta
W_{r,c,\rho}^3\) or by \(M^\eta N^2 K W_{r,c,\rho}\).
Set \(s_*=n^{3/5-\omega/4}\). For \(s\le s_*\),
\(M\sqrt s/(q d^{3/4})\ll n^{5\omega/8-\beta}\).
Hence \(W_{r,c,\rho}^2\ll M^\eta n^{2+5\omega/4}\).
For \(s>s_*\) with both effective pitches at most
\(O(M)\), use
\[
                 N^2 K\ll M^\eta M^3/(q^2 d s)
                            \ll M^\eta n^{2+5\omega/4-2\beta}.
\]
If the length pitch exceeds \(M\), then \(N\ll M^\eta\)
and \(K\ll M^\eta M\); if the center pitch exceeds
\(M\), \(K\ll M^\eta\) and \(N^2\ll
M^\eta(1+M/(q s_*))^2\ll M^\eta n^2\).
Thus every divisor piece has the right-hand bound in
(1) with its own literal mass. Minkowski joins only
divisor-many pieces **within each residue**. After
taking the fourth, this costs a subpower factor
times the sum of their fourths. Finally sum over \(r\)
using the actual disjoint mass partition. No factor
\(d\) occurs.

For the named light banks across the actual \(p,q\)
bands, \(\sum W\ll M^\eta P n^2\), since the nonzero
true native ordinary gap supplies the \(q\)-labels
at divisor cost and an admitted \(p\) fixes both
ordered rows. Thus the summed budget is
\(M^\eta P n^{4+5\omega/4}\), power-small at
\(B_4=n^{6+2\delta}/(P^5Q^4)\) whenever
\[
                           6a+4\beta+5\omega/4<2\delta
\]
with strict margin. The same bound applies to tuples
whose four actual scores all lie in one **unspecified**
residue modulo the bank's fixed \(d\).

More generally fix \(\kappa\bmod d\) and require
that the two actual folded score pairs use respective
residue patterns \((r+\kappa,r)\) and \((s+\kappa,s)\).
On any independently supplied bipartite coupling
of the labels \((r,s)\) with maximum degree \(J\)
on both sides, Hölder in the real phase and AM--GM
bound the total positive exact tuple count by
\[
                 O\!\left(J\sum_{\text{roles},\,r}
                                  \|G_{\mathrm{role},r}\|_4^4\right).
\]
Indeed each \(r\), \(r+\kappa\), \(s\), or \(s+\kappa\)
is charged by at most \(J\) edges in the corresponding
role. Thus (1) removes even moving unknown residue
classes, provided the coupling graph is fixed before
the tuples and has the indicated degree budget.
It can vary by bank and prescribed \(\kappa\).
This is an exact positive count; a phase-dependent
choice is a different assertion.

**Common exact score alone does not supply that graph.**
For example, let the two genuine chord-score differences
satisfy \(D=v_1-v_2=v_3-v_4\), and retain only \(d\mid D\).
The true two pairs do use residue patterns \((r,r)\),
\((s,s)\), but no relation \(r=s\) follows. The exact
positive phase to bound is
\[
   \int\left(\sum_r|G_r(\alpha)|^2\right)^2d\alpha
         =\sum_{d\mid D}
                     \big|[\,|G|^2\,]_{D}\big|^2 ,
\]
not the diagonal sum in (1).
In particular one cannot set \(d=D\) for each known
real fibre and then silently use (1) for all its
independent partners. At that fibre the whole
residue-coupling graph could have many different
classes with the same exact difference, and there is
also a distinct loss if the chosen modulus varies
across the unknown scores. For \(d\) prime in a band
larger than \(n^{5/2}\), averaging the total raw paired
mass \(\sum_{D\ne0,\ d\mid D}[\,|G|^2\,]_D\) over such
primes gives a small **typical** bound by the divisor
count, but the true score may choose an atypical prime.
Neither this residue estimate nor that average controls
the generic common-\(D\) off-diagonal term.
