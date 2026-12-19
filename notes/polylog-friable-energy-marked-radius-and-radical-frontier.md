# A true marked radius transfer and a balanced radical--gcd cutoff

19 December 2026 UTC. **Two positive estimates on the same
marked gap norm, not an upper bound on the whole S01 receiver.**
The second improves the
[previous direct two-leg subregion](polylog-friable-energy-palm-gram-and-outgoing-radical.md#7-direct-two-leg-payment-with-a-small-actual-divisor-menu)
without an assumption on the low part of the true gcd. Both retain
the original actual nonzero gap and marked menu wherever these
are used.

Use the frozen squarefree old palette \(B\) at ceiling \(V\),
write \(L=\log V\), and take its primes \(\le y\le C L^{3/2}\).
Let \(A_B(H)\) be the real stock through height \(H\), and
\(r_B(H,h)\) its ordered difference count. Set \(A_B(H)=\varnothing\)
below height \(1\). Keep a finite original menu \(\mathcal Q\) of
positive integer moduli fixed at all heights. Put
\[
 W(h)=\sum_{q\in\mathcal Q}1_{q\mid h},\qquad
 d\mu(H)=H^{-\lambda}\,dH/H,\qquad 2/3<\lambda<3/4.
\]
Use
\[
 {\cal E}^+=\int_1^V\sum_h W(h)r_B(H,h)^2\,d\mu(H),\quad
 {\cal E}^\circ=\int_1^V\sum_{h\ne0} W(h)r_B(H,h)^2\,d\mu(H),
 \quad {\cal D}=\int_1^V|A_B(H)|^2\,d\mu(H).
\]
Thus the exact zero term is \(W(0){\cal D}\). The next section
does not need the moduli to be units on the stock. Sections 2
and 3 only use a receiving palette whose primes are units at
each actual \(q\), as in the missing-prime application.

## 1. The marked difference survives the radius partition

Here the literal marked gap is
\[
                   h=x-x'=z-z',\qquad q\mid h .
\]
At each fixed actual \(q,H\), form the two true sum pairs
\((x,z')\) and \((x',z)\) at \(S=x+z'=x'+z\). The divisibility
condition is **the same residue** \(x\equiv x'\bmod q\).
If \(R(S,c)\) is the actual count of pairs \((u,v)\) with
\(u+v=S,\ u\equiv c\bmod q\), the marked full squared norm at
that \(q,H\) is exactly \(\sum_{S,c}R(S,c)^2\).
The sum over \(q\) has not been moved inside this square.

For \(0<\epsilon\le1\) split each \((S,c)\) into the two signs
of \(S-2u\) and geometric bins of positive
\(\lvert S-2u\rvert\) with ratio \(1+\epsilon\).
Put the radius-zero representation into its own bin.
Use a common class-count bound \(J_\epsilon\ll
1+\epsilon^{-1}\log(2V)\) and Cauchy before summing \(S,c,q\).
Two distinct representations in one bin have one difference
shore wholly below \(S/2\) and the other wholly above.
In the sorted actual word \(a<b<c<d\), the two radii are
\(d-a,c-b\), so \(0<|h|=b-a=d-c\le\epsilon(c-b)/2\).
If the same representation is used twice, it is the genuine
\(h=0\) term and belongs to just one bin.
Let \({\cal C}_{\epsilon,\mathcal Q}\) be the integrated strict
marked count of the separated short-edge words just described
(without requiring the actual bins). Then
\[
 {\cal E}^\circ\le
       J_\epsilon {\cal C}_{\epsilon,\mathcal Q}
                +(J_\epsilon-1)W(0){\cal D}.                 \tag{1}
\]
If one instead excludes the other trivial equal-sum ordering
from the left, the same inequality holds by positivity:
that ordering does not survive the same-sign strict split.

This is the marked version of the positive
[ordered-shore transfer](polylog-friable-energy-ordered-shore-radius-reduction.md)
**when the mark is on \(x-x'\)**. A condition on the other
cross-difference \(x+x'-S\) would instead pair complementary
residues and is not preserved. Neither an arbitrary extra
filter on \(h\) nor a mixed requirement that just one leg
use a specified complete short factor is asserted to survive
(1) word by word.

## 2. Pay a true large receiving gcd against its actual radical

Let \(\mathcal P\subseteq B\) be the actual receiving palette,
for example \({\cal V}\) of the thick copy. Its primes are
units at every original \(q\). For a nonzero \(h\) put
\[
       \ell(h)=\log\!\prod_{\substack{p\in\mathcal P\\p\mid h}}p,
       \qquad a_\lambda=\frac{3(1-\lambda)}4 .
\]
Let \(r_s(H,h)\) count receiving pairs in the actual
\(\mathcal P\)-stock with true gcd \(s\). Keep any additional
positive restrictions on this leg, or enlarge it to the
full leg with that true gcd. The other leg is assumed pointwise
at most \(r_B(H,h)\); in the actual copy this holds only after
using the uniqueness of each first root's **complete** short
part \(a\), not an arbitrary divisor menu.

Fix \(0<\nu_0<1\). There are constants \(C_1,c_1>0\) such
that the positive two-leg count in the region
\[
    h\ne0,\qquad \log s\ge L^{\nu_0},\qquad
           \log s\ge C_1\sqrt{\ell(h)}\,L^{a_\lambda}       \tag{2}
\]
is at most
\[
                 {\cal E}^+\exp(-c_1 L^{\nu_0}/\log L).
                                                                  \tag{3}
\]
This is uniform in the actual row multiplicity. There is
no extra eligibility condition on the low-prime part of \(s\).

Here is the paid dyadic construction. Split the true
\(\ell(h)\) into prescribed dyads \([Z,2Z)\), at most
\(O(\log L)\) of them. A nonempty class in (2) has
\(Z\gg L^{\nu_0}\), since \(s\) is squarefree and divides
the literal \(h\), so \(\log s\le\ell(h)\).
In this one class use the fixed multiplicative label weight
\[
 v_Z(p)=\max\{Z^{-1/2}p^{(1-\lambda)/2},\ p^{-3\lambda/4}\}
           \quad(p\in\mathcal P)
\]
and put \(A_Z=\sqrt Z\,L^{a_\lambda}/\log L\).
The two positive logarithmic costs
\[
 \log\!\left(\sum_{\substack{s\mid h\\s\ {\rm squarefree}\\
                                  \operatorname{supp}(s)\subseteq\mathcal P}}
                         v_Z(s)\right),\qquad
 \log\!\left(\sum_{\substack{s\ {\rm squarefree}\\
                                  \operatorname{supp}(s)\subseteq\mathcal P}}
                         s^{\delta-\lambda}/v_Z(s)\right),
 \qquad \delta=1/\log L,
\]
are \(O(A_Z)\), uniformly in that class. To check the literal
divisor side, the real radical has \(O(Z/\log L)\) prime
factors, by the factorial bound, since its logarithm is \(<2Z\)
and \(\log Z\gg\log L\). The high branch of \(v_Z\) is at most
\(O(Z^{-1/2}L^{a_\lambda})\). On the height side its inverse
gives \(Z^{1/2}p^{-(1+\lambda)/2+\delta}\), and the sum over
the actual primes is \(O(A_Z)\) by the prime upper bound,
using \(p^\delta=O(1)\). The low branch switches at
\(p_0=Z^{1/(1+\lambda/2)}\). Its two integer-sum bounds
are \(O(Z^{3/8})\) and \(O(Z^{5/8})\), respectively;
the factor \(p^\delta\) is bounded here as well.
These are smaller than \(A_Z\), since \(Z\le L\) and
\(a_\lambda>1/8\). No approximate Euler law on the
true row's support is used.

In the class \(Z\le\ell(h)<2Z\), (2) implies
\(s\ge S_Z=\exp(\max\{L^{\nu_0},C_1\sqrt Z\,L^{a_\lambda}\})\).
Cauchy in the actual divisors of each literal \(h\) gives
\[
  \left(\sum_{s\ {\rm eligible}} r_s(H,h)\right)^2
   \le
      \left(\sum_{\substack{s\mid h\\s\ {\rm allowed}}}v_Z(s)\right)
      \sum_{\substack{s\ {\rm eligible}\\s\ge S_Z}}
                                   r_s(H,h)^2/v_Z(s).
\]
Divide the actual roots of the receiving leg by their \(s\).
The normalized difference \(h_0=h/s\) is nonzero and its
true height is \(H/s\). Squarefreeness depletes the prime
palette by the support of \(s\); we only then enlarge it
positively back to the same frozen \(B\).
Since \((s,q)=1\) for every \(q\) in the actual menu,
\(W(sh_0)=W(h_0)\) exactly. Integrating the shortened pairs
therefore gives at most \({\cal E}^+s^{-\lambda}\), with
upper height endpoint \(V/s\). Hence the squared receiving
norm in the class is
\[
         \ll {\cal E}^+e^{O(A_Z)} S_Z^{-\delta}.
\]
Choose \(C_1\) larger than the constants in the two Euler
bounds. The last factor beats the Euler cost and leaves
\(\exp(-c L^{\nu_0}/\log L)\), uniformly, because its
logarithm is the negative of the maximum of
\(L^{\nu_0}/\log L\) and \(C_1 A_Z\).
Cauchy against the other actual leg costs its
\({\cal E}^+\) square root. The \(O(\log L)\) dyads are
harmless and (3) follows. No divisor count at zero
and no second missing-\(q\) menu occur in this argument.

For example, \(\lambda=.748\) and \(\nu_0=.55\) permit all
gcds \(s\ge\exp(L^{.55})\) whenever the actual
\(\ell(h)\le L^{.72}\), since \(.189+.72/2=.549<.55\).
More generally, if \(\ell(h)\le L^\gamma\) and
\(\nu>\gamma/2+a_\lambda\), the same proof with a small
fixed \(\delta>0\) gives \(\exp(-cL^\nu)\) for \(s\ge
\exp(L^\nu)\): the high height-Euler exponent increases
by \(1.5\delta\), which can be kept strictly below \(\nu\).
At these numerical parameters the remaining
large-\(s\) branch, when present, can only have
\(\ell(h)\gg L^{.722}\) and \(\log s\ll L^{.689}\);
this says nothing about the small-\(s\) extreme rows.

## 3. Simultaneous restrictions under a genuine marked lower bound

For the full positive receiver, use \(\mathcal P=B\)
if all \(q\) are missing from \(B\).
A same-bin count from (1) can be bounded by the strict
positive upper set there, then (3) deletes the sector (2)
from that positive upper set. Its error times \(J_\epsilon\)
is still small when \(\log J_\epsilon=o(L^{\nu_0}/\log L)\).
For an actual mixed copy, (3) is directly applicable when
its opposite leg has the real bound \(r_B(H,h)\);
(1) does not transport that copy across bins.

If \(\mathcal Q\) is specifically the whole menu of products
of \(j\) distinct primes from one actual missing bank, then
\(W(h)=\binom{d(h)}j\), with \(d(h)\) its true number of
dividing bank primes. After (1), the positive contribution
with \(d(h)\le D_0\) costs at most
\(\binom{D_0}j\) times the full unmarked energy norm.
Thus high \(d(h)\) can be required in the resulting
separated short-edge subfamily **when the original marked
lower bound, divided by \(J_\epsilon\), pays this actual
low-count cost as well as the zero diagonal and (3)**.
This is not a termwise preservation of an original \(d(h)\)
filter. The joint high-\(d\), large-radical or small-gcd
receiver remains to be estimated.
