# Three source surfaces at once: early menus nearly up to the two-thirds power

**Proved obstruction, not a supply.** Keep all original words
\(P\sim_p Q\) of [the normalized physical score](original-smooth-polarization.md),
with \(M\le n^{C_0}, T=T_8(A)\ge n^{5+\delta}, 0<\delta\le1\).
Here \(p\asymp n\) is the old matched prime, \(q\asymp n^\gamma\)
an independent **unmatched** prime, \(0<\gamma\le\delta/16\).
For typical \(p\), then typical \(q\), let each actual source \(P\)
choose at most \(J\) equations
\[
                (\sigma x)\cdot y^{\odot2}+a\cdot y+c=0
                           \pmod q,                              \tag{1}
\]
where \(x,y\) are the four normalized integer coordinates of \(P,Q\),
respectively, with \(g(t)=t^3+\kappa t,\ z=\sum g(x_j)=\sum g(y_j)\).
The permutation \(\sigma\), linear vector \(a\) and scalar \(c\)
can vary separately with the entire source, equation, \(p,q\).
The left side can also be rescaled by any nonzero scalar.
There is **no** \(q\)-match assumption here.

Write \(N_J\) for the number of true \(p\)-matched pairs covered
by at least one of the chosen equations. For any fixed
\(0<\eta<1\), with \(L=n^{o(1)}\),
\[
 \boxed{\displaystyle
 N_J\le L(T/p)\left(q^{-\eta/2}+Jq^{-2/3+2\eta/3}\right).}         \tag{2}
\]
Thus \(J\le q^\beta,\ 0\le\beta<2/3\) permits
\(\eta=(4-6\beta)/7\), giving
\[
                    N_J\le L(T/p)q^{-(2-3\beta)/7}.                \tag{3}
\]
In particular (3) applies to lists of actual third parameters:
by [the true expansion](original-smooth-polarization.md#choose-the-third-point-test-after-the-source)
a projective choice other than zero gives (1). The parameter zero
is handled separately: the condition \(R=0\) reverses to \(S=0\);
take the union over all 24 fixed permutations in the reversed
stock, dropping the original source restrictions, and apply (2)
with \(J=1\). Hence these upper bounds include lines with a
degeneracy and need no uniqueness hypothesis. A bounded true
weight, such as the physical phase \(e(d[s(P)-s(Q)])\), cannot
increase a deletion cost. If \(H(d)\ge T/L\), removing all covered
words thus preserves its old matched numerator up to power-small
absolute error at any fixed \(\beta<2/3\), not merely along one
specific earlier weighting.

## 1. Smoothness on the exact integers

Let \(i=(z,t\bmod p)\) be the old cell with \(m_i\) actual owners
and \(W=\sum_i m_i^2\le LT/p\). Use the same cleanup as for
[the mixed probe](original-smooth-polarization.md) and
[the smooth cap (10)](original-marked-crossing-walsh.md).
The latter was stated for \(\eta<1/2\), but its proof works here
for \(0<\eta<1\) without changing the degree budget: the sample
size is \(O(Q_0^{2-\eta})\) with \(Q_0=n^\gamma\), the vanishing
polynomial has degree \(O(Q_0^{1-\eta/2})\le n^{\delta/16}\)
eventually and logarithmic height \(O(Q_0^{1-\eta/2}\log M)\).
Consequently the missed nonzero divisibility cost is
\(L Q_0^{-\eta/2}\), and the original \(n^{-\delta/32}\) is
affordable as well.

We may replace \(f\) by \(-f\) to arrange a positive leading
coefficient and discard the bounded initial segment so all
normalized \(x_j\) and \(g(x_j)\) are strictly positive.
Use \(q\) for which the retained levels are nonzero modulo \(q\).
In addition, for every surviving owner require
\[
              \sum_{j\in I}x_j^3\ne0\bmod q
                   \qquad(\varnothing\ne I\subseteq[4]).
\]
These fifteen numbers are positive integers of polynomial height
before choosing \(q\). Their prime-divisor cost is \(LW/Q_0\)
averaged over \(q\). The same observation pays the nonzero
integer \(z\). All cleanup together costs \(\le L(T/p)q^{-\eta/2}\)
for typical \(p\) then typical \(q\); these choices will also obey
one further averaging condition in §3. There is no factor of \(J\)
on this cost because we count the union, not its multiplicity.

Divide the remaining owner list in cell \(i\) by its **old**
size \(m_i\), defining a subprobability \(\mu_i\) on actual
owners. Its pushforward to \(\mathbb F_q^4\) has atom mass at
most \(q^{-2+\eta}\) by the two-coordinate cap, and lies on
\(X_z:\sum g(y_j)=z\). We do not require different lifts to make
the same choices.

## 2. Pair and triple geometry over the auxiliary field

At infinity the equations for a leading row \(v=\sigma x\) are
\[
                 \sum Y_j^3=0,\qquad\sum v_jY_j^2=0
                     \quad\text{in }\mathbb P^3.
\]
This is a smooth complete-intersection curve over the algebraic
closure: if the gradients were dependent, the nonzero coordinates
would be proportional to the corresponding \(v_j\), excluded by
the subset-cube tests. The Fermat surface is smooth and irreducible,
and no quadric can contain it. The complete intersection is connected:
the Koszul resolution of its ideal is
\(0\to\mathcal O(-5)\to\mathcal O(-3)\oplus\mathcal O(-2)\to
\mathcal I\to0\), so \(H^1(\mathcal I)=0\) by the vanishing of
intermediate line bundle cohomology on \(\mathbb P^3\).
Thus its global functions are constants. Smoothness and connectedness
imply irreducibility. Twisting the same resolution by two gives
\(h^0(\mathcal I(2))=1\).

* Two nonproportional rows impose two equations (1) on \(X_z\)
  with at most \(O(q)\) common target residues. Otherwise a
  two-dimensional or larger geometric component would meet infinity
  in at least a curve, impossible by the preceding one-dimensional
  space of vanishing quadrics. More precisely, all affine components
  have dimension at most one and total degree at most \(3\cdot2^2\)
  by Bézout. Each positive-dimensional component has a nonconstant
  coordinate; slicing by its \(q\) values bounds rational points by
  \(q\) times its degree. No smoothness of an affine intersection
  has been imposed.
* For three rows let \(C_j=(-1)^{j+1}\det(M_{\widehat j})\)
  be the signed maximal minors of the matrix \(M\) of those rows,
  \(w_j=C_j^3\). Put
  \[
  D(C)=\left[(w_1+w_2-w_3-w_4)^2-4(w_1w_2+w_3w_4)\right]^2
                      -64w_1w_2w_3w_4.                            \tag{4}
  \]
  If \(D(C)\ne0\bmod q\), the three equations on \(X_z\) have at
  most \(24\) common targets. Indeed there can be no projective
  point at infinity: \(M\) has rank three, so after scaling
  \(Y_j^2=C_j\), and a signed sum of the four square roots of
  \(w_j\) would have to vanish. Squaring the equality of the
  two pairs twice gives (4) equal to zero. Conversely, over the
  algebraic closure in characteristic different from two, (4)
  equal to zero allows signs of \(\sqrt{w_1w_2},\sqrt{w_3w_4}\)
  making the two squared pair sums equal, hence the original
  signed sum vanish. This includes zero entries. Without infinity
  all affine components have dimension zero, and Bézout gives
  \(3\cdot2^3\).

## 3. Pricing the failed triple test on actual owners

All estimates of triples within a cell use the product of three
copies of \(\mu_i\). Take the union over the bounded choices of
three permutations; do not yet choose any of the linear corrections.
We show that, with external weights \(m_i^2\), the mass of triples
failing (4) modulo \(q\) is at most
\[
                           L(T/p)q^{-1+\eta}.                      \tag{5}
\]

First, modulo \(q\), the mass of three proportional rows is at
most \(O(q^{-4+2\eta})\) per cell. Indeed, through the origin any
ray has at most three intersections with \(X_z\), since \(z\ne0\).
The mass of triples of rank two is \(O(q^{-1+\eta})\): fix
any two independent rows, then the last lies in their two-plane
through zero, where the score equation restricts to a nonzero
polynomial by its value at zero. This gives \(O(q)\) points
and uses the same atom cap. Take the union over which two were
chosen. These estimates also price integer row rank below three.

Second, each nonzero **integer** \(D(C)\) has height polynomial
in \(n\) and hence vanishes for at most \(L\) of the primes \(q\).
The original weight of each triple, prior to cleanup, is exactly
\(m_i^2/m_i^3=1/m_i\). Consequently even though the surviving
lists and orientation choices can depend on \(q\), using the
full original triples and all finitely many permutations costs
at most \(LW/Q_0\) on average. Use Markov with a slowly growing
loss. This is the extra typicality condition of §1.

Finally consider \(D(C)=0\) **in the integers** at rank three.
Since rows are positive, the real vector \(C\ne0\) has both
positive and negative coordinates. In a complex signed sum of
the four \(\sqrt{C_j^3}\), the real and imaginary parts must
vanish separately. There must be two positive entries of equal
size and two negative entries of equal size. Thus up to permutation
\(C=(r,r,-s,-s)\) with \(r,s>0\), and **every** row has the same
prescribed ratio of complementary two-coordinate sums.

Given the first row, each of the other rows has at most \(L\)
possible true integer values for that partition. To see this,
write the two positive sums \(U,V\) in their fixed reduced ratio.
Their common factor divides the nonzero \(z\), because \(a+b\)
divides \(g(a)+g(b)\). This gives \(L\) choices of \(U,V\).
With \(a,b\) the first pair, \(c,d\) the other,
\[
  3U(a-b)^2+3V(c-d)^2=4z-U^3-V^3-4\kappa(U+V).
\]
A zero right side fixes both differences, a negative side gives
nothing, and a positive one has at most \(L\) solutions uniformly:
after multiplying \(U(a-b)^2+V(c-d)^2=K\) by \(U\), map to
\(U(a-b)+\sqrt{-UV}(c-d)\) in the imaginary quadratic field.
The norm is \(UK\); in its maximal order the number of ideals
of this norm is at most the divisor function, and there are
at most six units per principal ideal. All parameters have
polynomial height. There are at most three partitions per first
row. If a cell survives, \(m_i\ge q^{2-\eta}\) by the cap.
The resulting ratio-constrained mass is at most
\(L/m_i^2\le L q^{-4+2\eta}\). This proves (5).

## 4. Cubing the early-list incidence

For a fixed target \(Q\) in cell \(i\), let \(B_i(Q)\) be the
\(\mu_i\)-mass of sources with a menu hit. Cube this quantity.
Conditional on the three actual source owners, there are at most
\(J^3\) choices of their tests. The target mass of the intersection
is at most \(24 q^{-2+\eta}\) for a good triple and
\(O(q^{-1+\eta})\) for a failed triple with some nonproportional
pair. If some allowed triple of orientations has all rows
proportional, use the trivial mass one and its stronger source
bound above. The finite union over orientation choices in (5)
allows the choices to be made after \(q\) is known. Consequently
\[
 \sum_i m_i^2\int B_i(Q)^3\,d\mu_i(Q)
  \ll L(T/p)J^3\left(q^{-2+\eta}+q^{-2+2\eta}+q^{-4+2\eta}\right).
\]
Hölder with total target mass at most \(W\) bounds the cleaned count
by \(L(T/p)J q^{-2/3+2\eta/3}\). Restoring the union cost from §1
proves (2).

**Limit.** This is a true integer triple argument, not just
a generic dimension assertion. In particular the signed-minor
condition over the integers is essential when excluding the
coordinate-sum-ratio obstruction. But nothing here forces the
actual excess into early menus at \(q\) or at \(p\); the center
remains open. [Regression](../experiments/original_triple_source_menus.py)
checks signed minors, true raw-ratio degeneracies, exceptional
primes, the common-target count and the incidence cube identity.
