# Native rough-gap, four-mark and covering receivers

2026-12-15 UTC · **Proved reductions and barriers. No proof of the target bound.**

Use the full fixed-cutoff extremal envelope \(E_*=E_{\rm full}(X)\), \(E_{\rm full}(X/w)\le E_*w^{-\beta}\), from the [primitive reduction](polylog-friable-energy-primitive-envelope.md), with \(\beta\) close to \(3/4\). As elsewhere \(y=(\log X)^{3/2}\) stays fixed when a cofactor is shorter.

## 1. Coprime mark banks, with no loss of a fixed positive fraction

For any fixed small \(\epsilon>0\), discard roots having a full prime power \(p^a\ge X^\epsilon\). In the \(L^4\) norm, the discarded union is bounded by the triangle inequality over only \(X^{o(1)}\) powers and the envelope, giving \(E_*^{1/4}X^{-\beta\epsilon/4+o(1)}\). Also restrict to roots above \(X^{1-\epsilon}\) using Hölder and the same envelope. Thus the retained energy still contains a positive fraction of any hypothetical near-extremal contribution. Color each prime independently into two private palettes. A remaining root's prime-power log weights have fixed sum \(\log n\asymp\log X\), and maximum \(\epsilon\log X\). Each color has mean \((\log n)/2\) and variance at most \(\epsilon(\log X)^2/4\). Thus either of the two chosen colors has enough log mass to furnish a mark of size \(X^{1/10+o(1)}\) with probability \(1-O(\epsilon)\). For every right pair a union bound suffices; their color events need not be independent. Fix a coloring keeping a positive fraction of the original equalities, and greedily mark the two right roots from opposite palettes. This makes **every** pair of labels \(q,r\) in the respective banks coprime.

For the [double native receiver](polylog-friable-energy-double-cofactor.md), the nonzero raw cofactor differences \(h_1,h_2\) have \(h_1=rt,\ h_2=qt\). Their ratio \(h_2/h_1=q/r\) fixes both label integers, not just their proportionality class. The outer actual bank is at most \(X^{1/15+o(1)}\). Set \(U=\mathcal S(X^{9/10+o(1)};y)\) containing both cofactor stocks, and, for ordinary primes \(\ell\), set
\[
 M_\ell=\#\{(u,v)\in U^2:u\ne v,\ \ell\mid u-v\}.
\]
For \(t\)'s with any \(\ell\mid t,\ \ell\asymp L\), the mixed count in the receiver, including the external bank, is at most
\[
 X^{1/15+o(1)}\sum_{\ell\asymp L}M_\ell^2.
\]
This is a positive upper bound: charge the two true nonzero differences to their actual ordered cofactor pairs at the same \(\ell\); they determine the label pair. A prescribed stock of rough composite divisors works the same way. Consequently an arithmetic estimate
\[
 \sum_{\ell\asymp L}M_\ell^2\ll X^{o(1)}(X^{6/5}/L+X^{3/5})
\]
would pay the sector \(L>X^{31/60+\epsilon}\). This estimate is **not proved**. The divisor average gives only \(\sum M_\ell\ll X^{3/5+o(1)}\), and the real AP occupancy cap gives only \(M_\ell\ll X^{3/5+o(1)}L^{-1/3}\). If \(\ell>\sqrt{X/(qr)}\), the nonzero log-free gap spectra from the native \(\ell\)-grids are already disjoint in their integer supports; Parseval over them simply sums the restricted raw gap energy, rather than adding a new large-sieve gain.

## 2. Two actual native logarithmic digits would suffice in a large-prime sector

Keep the [signed product ratio](polylog-friable-energy-raised-gcd.md) \(z=(u+rt)v/(u(v+qt))\) in the coprime mark sector, and fix only the first chord \(u,u+rt\). Let \(D\mid t\) be odd and \(y\)-rough, known from this first chord, and use local logs normalized by \(\log(1+t/u_*)\) at the \(p\)-places of \(D\). As a function of the still unseen \(v\), the normalized log is a truncated isometry:
\[
 v_p\big(\log_\star z(v)-\log_\star z(v')\big)=v_p(v-v'),
\]
up to the chosen depth, since \(p>y\) makes the cofactor scale \(q\) and the denominators units. Hence any one prescribed log value mod \(D^j\) selects at most one cofactor progression, containing at most \(X^{o(1)}(1+U/D^j)^{1/3}\) true entries \(v\). Per label pair the first chord stock is at most \(X^{o(1)}(X/q)^{2/3}r^{-1/3}\) by the true AP bound. Summing both banks (one for the pair, one external Cauchy bank), \(J\) early log bins cost at most
\[
 J X^{o(1)}\left(X^{7/10}+X D^{-j/3}\right).
\]
Use a uniform lower bound on \(D^j\) when it varies; summing actual divisors of a first gap adds at most \(X^{o(1)}\). Thus \(D^j\ge X^{3/4+\epsilon}\) and \(J\le X^{\min(1/20,\epsilon/3)-\epsilon'}\) suffice with positive margins. For a native prime \(\ell>X^{1/2}\) this is only a **two-digit** condition, chosen before seeing the second cofactor. No such menu is proved. The deep near-Sidon statements about true ratio returns do not supply it.

In the same sector, the elementary real near-one band is also paid: write \(t\asymp T>0\) and \(W\asymp \varepsilon X^2/(QR T)\), \(Q=R=X^{1/10}\). Then \(|z-1|\le\varepsilon\) requires \(|rv-qu|\ll W\). Given \(q,r,u\), this restricts \(v\) to an interval of length \(O(1+W/R)\); given \(q,r,u,v\), the true first marked shift \(u+rt\) occupies a progression in a \(t\)-interval of length \(O(T)\). Using both genuine AP caps, and summing the labels and outer bank, gives
\[
 X^{o(1)}\left(X^{7/10}+X\varepsilon^{1/3}\right),
\]
so \(\varepsilon<X^{-3/4-\epsilon}\) suffices. This is an archimedean band, not the general native logarithmic bin.

## 3. One extra small annihilator after four genuine marks

Write a true primitive quartet as \(\sum q_i u_i=0\) with signs in \(u_i\), balanced \(q_i\asymp D=X^\gamma,\ |u_i|\asymp H=X^{1-\gamma}\), and choose \(\gamma>3/4\). Suppose a particular independent integer row \(v\cdot q=0\) of height \(V\ge1\) is supplied with \(VH\ll D\). Set \(|v_4|=V\) after permutation, \(w_i=v_4u_i-u_4v_i\) for \(i\le3\), and \(g=(w_i)\), \(h=\max_i|w_i|/g\). For fixed \(u\), eliminate \(q_4\) and normalize the remaining primitive row. Take \(|w_3/g|=h\), \(e=(w_2/g,h)\). Then \(q_1\) is constrained modulo \(e\) because \((w_1/g,e)=1\), and \(q_2\) for each \(q_1\) modulo \(h/e\). The two AP caps give at most \(X^{o(1)}D^{2/3}h^{-1/3}\) possibilities, and \(q_3,q_4\) are determined. For fixed \(h\)- and \(\max |w_i|\)-dyads, pick \(u_4\) and a coordinate with nonzero \(w_i\) (this coordinate ranges in a window of length \(O(\max |w_i|/V)\le O(H)\)). Charge \(g\) by its divisors of that nonzero \(w_i\). The two remaining coordinates run over intervals of length \(O(\max|w_i|/V)\) and AP steps at least \(g/V\), so the two true caps give \(X^{o(1)}h^{2/3}\). Thus the number of these \(u\)'s is at most \(X^{o(1)}H^{2/3}h^{2/3}\).

A sharper dyadic count uses primitive \(v\). Put \(g\asymp G\), \(d=\gcd(g,v_4)\), and \(T_1=\min(H,O(Gh/V))\). Then \(d\mid u_4\), since \(d\mid u_4v_i\) for each \(i\) and the row \(v\) is primitive. There are at most \(X^{o(1)}(H/d)^{1/3}\) choices (none if \(d>H\) up to the dyadic constants). The nonzero \(w_i\) costs at most \(X^{o(1)}(1+T_1)^{1/3}\) choices, and determines \(g\) up to a divisor factor. Each other coordinate has AP step \(g/d\), giving
\[
 \#u\ll X^{o(1)}(H/d)^{1/3}(1+T_1)^{1/3}(1+dT_1/G)^{2/3}.
\]
On \(dT_1/G\ge1\), multiply by the \(q\)-cost and optimize \(T_1 h^{-1/3}\) at \(h\asymp VH/G\), giving \(X^{o(1)}D^{2/3}H(d/(VG))^{1/3}\le X^{o(1)}D^{2/3}H V^{-1/3}\). On \(dT_1/G<1\) the cost is at most \(X^{o(1)}D^{2/3}H^{2/3}\). Unioning all primitive \(V\le X^\nu\) thus costs
\[
 X^{o(1)}D^{2/3}\big(H X^{11\nu/3}+H^{2/3}X^{4\nu}\big),
\]
below \(3/4\) for \(\nu<\min((\gamma-3/4)/11,1/48)\), provided \(VH\ll D\). If \(v\) and \(u\) are proportional, a primitive original \(u\)-row of height \(\asymp H\) rules it out at these shorter heights (a subpower common divisor is harmless). The argument also allows a fixed affine right-hand side with the adjusted congruence, but does not union all such right-hand sides at no cost. No supply of this second row is proved. Changing the marked divisor of each same root acts by opposite diagonal scaling of \(q,u\); pulling it back gives the very same integer row, not an independent one. If an ordinary-prime rereading is merely projectively proportional to \(u\), modulus greater than \(O(HV)\) already forces rational proportionality via the \(2\times2\) minors, before a larger modulus can certify a distinct small real row.

## 4. Low-rank covering fails even inside a smooth dyadic fibre

Every coset of every multiplicative group of rank \(O(\log X)\) intersects the \(y\)-smooth rational points of height \(\le X^C\) in only \(X^{o(1)}\) points, uniformly in the group and coset. If nonempty, divide by a rational representative and intersect the group with \(\mathbb Q^\times\); the exponent vectors of the original points then lie in an affine space of no greater rank. Freeze all prime exponents at \(p\le\log X\); their actual numerator/denominator parts have \(X^{o(1)}\) possibilities by Rankin with any fixed positive exponent. The remaining signed exponent vector has \(\ell^1\) size \(O(\log X/\log\log X)\). Project to an injective set of at most \(O(\log X)\) affine pivot coordinates. Signs and stars-and-bars give log-cardinality \(O((\log X/\log\log X)\log\log\log X)=o(\log X)\). In particular an \(X^\eta\) genuinely smooth cofactor or rational-ratio stock still needs essentially all its points as separate cosets for the ranks in [Agrawal–Bloom–Petridis, Lemma 5 / Theorem 6](https://arxiv.org/html/2512.04931v2#S4.SS2). Their low-rank coset cover cannot be made effective just by fixing literal \(q,r,t\).

**Next exact tests:** a shallow native log bin or a prime-mean-square estimate must explicitly preserve the two original cofactor fronts on the same \(t\); the four-mark route must exhibit a second genuinely independent row, or use a different signed estimate. None of these assumptions is asserted for the residual by this checkpoint.


## 5. On very long original marks the genuine cofactor row is unique

There is now a **proved** result in the direction opposite to a
many-row supply. At the primitive extremizing height \(T\), take
a fixed coefficient cell \(x_i=c_i b_i\) as in the
[primitive reduction](polylog-friable-energy-primitive-envelope.md),
with the \(b_i\) pairwise coprime and coprime to every \(c_j\).
The height deletion permits \(x_i\ge T^{1-o(1)}\).
For any fixed \(\gamma<1\), each \(b_i\) has an actual divisor
\(q_i\in[D,yD]\), \(D=T^\gamma\), by its greedy prime prefix.
The marks are automatically pairwise coprime on every actual
word. Take signed cofactors \(u_i=\pm c_i b_i/q_i\) and divide
the entire row by the fixed \(\gcd(c_1,c_2,c_3,c_4)\).
Then it is primitive, each \(|u_i|=H T^{o(1)}\) with
\(H=T^{1-\gamma}\) (also \(|u_i|\ge H T^{-o(1)}\)), and
all \(\gcd(u_i,u_j)=T^{o(1)}\). Each coordinate remains a
genuine signed smooth integer. The equality \(q\cdot u=0\)
is exact. Choosing one such factor deterministically retains
one record per original word; allowing all multiplies only
by a subpower factor. A fixed coefficient cell can retain
a subpower fraction of the initial energy.

On this branch, **all marked words on tuples \(q\) supporting
at least two distinct such primitive rows**, even allowing all
genuine native marks, number at most
\[
                   T^{o(1)}D^{2/3}H^2=T^{2-4\gamma/3+o(1)}.
                                                                  \tag{5}
\]
Thus for \(\gamma>15/16\) this sector lies below the desired
endpoint; in an excess-energy test choose \(\gamma\) with a
strict margin below its hypothesized exponent. At
\(\gamma>3/4\) there cannot be three independent height-\(H\)
rows on the same primitive \(q\): their signed \(3\times3\)
minors would give a nonzero vector proportional to \(q\),
but of height at most \(H^3T^{o(1)}<D\).

To prove (5), assign each word on a reused \(q\) one other
genuine primitive row \(u'\) with the same slot signs.
The two rows are independent: proportional primitive rows
with the signs fixed would be identical.
Let \(R\) be the largest magnitude of their \(2\times2\)
minors, and \(g\) the gcd of those minors. Put \(\Delta=R/g\).
The integer kernel plane is saturated. Its primitive
Plücker vector is the signed complementary vector of their
minors divided by \(g\), by elementary integer exterior
algebra (or completing a basis of the saturated row lattice).
Project the kernel plane onto two coordinates where that
Plücker vector has magnitude \(\Delta\); the image is a
lattice of index \(\Delta\) in \(\mathbb Z^2\), and projection
is injective. Its two Hermite-normal-form stages constrain
those coordinates to progressions with moduli of product
\(\Delta\). Each modulus is at most
\(\Delta\le H^2T^{o(1)}\ll D\) in the stated range.
The genuine AP caps therefore give at most
\(T^{o(1)}D^{2/3}\Delta^{-1/3}\) smooth mark tuples per row pair.
The other two mark values are determined.

For the weighted sum over row pairs, select \(i,j\) attaining
the maximum \(R\). First choose \(u\) and \(u'_i,u'_j\);
this costs \(T^{o(1)}H^{4/3+2/3}=T^{o(1)}H^2\).
Each possible \(g\) divides the now fixed nonzero minor,
so there are \(T^{o(1)}\) choices. Primitivity of \(u\) and
the minor divisibilities imply \(u'\equiv\lambda u\bmod g\)
for a scalar \(\lambda\) (combine with a Bézout identity for
the four coordinates of \(u\)). Given the two fixed
coordinates of \(u'\), \(\lambda\) has at most
\((g,u_i,u_j)=T^{o(1)}\) possible residue classes.
Each remaining coordinate \(u'_k\), with \(k\notin\{i,j\}\),
is then both in an interval of length \(O(R/|u_i|)\)
by its minor bound and in a fixed class modulo \(g\).
The actual smooth AP cap costs
\(T^{o(1)}(1+\Delta/H)^{1/3}\) per coordinate.
Consequently, multiplying by the projected-lattice saving
has harmless factor
\(\Delta^{-1/3}(1+\Delta/H)^{2/3}\le T^{o(1)}\),
uniformly for \(1\le\Delta\le H^2T^{o(1)}\).
This proves (5), with no subtraction from a signed moment.
The fixed cell coefficients and signs impose no extra
factor beyond the displayed subpower losses.

This gives a partial function from the literal ultra-long
four-mark tuple to at most one actual primitive small row
on the unpaid high-energy sector. It is **not** a decoder
that gives a short list of mark tuples from the first roots.
In particular changing the divisors of the **same** quartet
still rescales opposite columns and coefficients rather than
giving two independent constraints on one fixed mark tuple.
The surviving single-row correlation remains open.


## 6. Three very long marks suffice when the fourth root is shared

There is also a finer receiver for repetitions with only three
literal native marks \(q_i\asymp D=T^\gamma\).
Consider a pair of genuine fixed-cell words with three such common
marks and fourth roots \(nz,mz\), where \((m,n)=1\),
\(B=\max(m,n)\) and \(z=T^{1+o(1)}/B\). Write their exact
signed equations as \(q\cdot u=nz,\ q\cdot v=mz\), with all
three \(|u_i|,|v_i|=H T^{o(1)}\), \(H=T^{1-\gamma}\), and
the subpower inter-coordinate gcds of section 5.
Assume the rows \((u,-n),(v,-m)\) are independent. If
\(n=m=1\), this is automatic for distinct \(u,v\) on actual
positive \(z\). The proportional-rescaling case for other ratios
is not counted by this receiver.

Let \(R\) be the largest absolute \(u_i v_j-u_j v_i\), \(g\)
the gcd of all minors of the full two-row matrix, and
\(\Delta=R/g\). Here \(R\ne0\): proportional \(u,v\) on these
actual equations would make the two full rows proportional.
Project the saturated kernel onto the complementary native
coordinate \(q_k\) and \(z\); this is injective with lattice
index \(\Delta\). If \(H^2 T^{o(1)}\ll\min(D,T/B)\), the two
progression stages give at most
\(T^{o(1)}(DT/(B\Delta))^{1/3}\) smooth possibilities.
All values being projected are literal original factors
or gcds and so are indeed smooth.

For fixed \(m,n\), first choose the three entries of \(u\)
and one \(v_i\) with \(m u_i-n v_i\ne0\), at cost \(H^{4/3}T^{o(1)}\).
Then \(g\mid(m u_i-n v_i)\), at a divisor cost.
Since all \(m u_j-n v_j\) vanish modulo \(g\),
\(t=(g,n)\) divides all three \(u_j\), so \(t=T^{o(1)}\).
The remaining \(v_j\)'s lie in known APs of step \(g/t\)
and intervals of length \(O(R/|u_i|)\).
Their two smooth receivers give \(T^{o(1)}(1+\Delta/H)^{2/3}\).
As in section 5, the product with \(\Delta^{-1/3}\) is subpower.
The result per fixed ratio is
\[
                    T^{5/3-\gamma+o(1)} B^{-1/3}.
\]
If the fourth root is literally shared this is below \(3/4\)
at \(\gamma>11/12\). If instead \(z=T^{\gamma_4+o(1)}\)
with \(\gamma_4>2(1-\gamma)\), union the smooth numerator
and denominator labels at cost \(B^{2/3+o(1)}\), giving
\(T^{2-\gamma-\gamma_4/3+o(1)}\) for these nonproportional
pairs. This is a positive receiver, not an assertion that
a corresponding repetition or additional row is supplied.


## 7. Sharper smooth counting on small-index kernel planes

In the actual two-row plane of section 5, suppose that the
projected index obeys \(\Delta\le D^\mu\) for a sufficiently
small fixed exponent. Its two literal Hermite-normal-form
steps have product \(d_1d_2=\Delta\). Fix a first smooth
coordinate \(q_i\) in its \(d_1\) progression. The second
\(q_j\) follows a known progression of step \(d_2\).
Some third coordinate \(q_\ell\) varies nontrivially with
\(q_j\) at fixed \(q_i\): otherwise the plane contains the
axis vector \(e_j\), which fails the original nonzero
cofactor row. The two varying genuine marks satisfy a
fixed polynomial-height affine equation. If its intercept
is nonzero, the [progression-scale affine receiver](polylog-friable-energy-smooth-gap-pairs.md#5-an-affine-pair-bound-at-the-genuine-progression-scale)
saves a fixed power against \((D/d_2)^{1/3}\).
If its intercept is zero, the exact reduced ratio and
pairwise coprimality of the original marks determine the
pair. Multiplying by the first progression bound therefore
improves the smooth marked-plane count to
\[
                     D^{2/3-\epsilon}\Delta^{-1/3}T^{o(1)}
\]
for some fixed positive \(\epsilon\) in the small-index
sector (after decreasing the progression-scale exponent
to absorb \(d_2\)). The high \(\Delta\asymp H^2\) branch
of the total section 5 count is not necessarily in this
range, and there is still no high-energy supply of the
necessary independent rows.
