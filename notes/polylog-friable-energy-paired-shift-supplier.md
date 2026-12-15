# Genuine paired nonzero shifts from private banks

2026-12-15 UTC · **A positive supplier, not a global payoff.**
The supplier keeps the actual same cofactor stocks, both literal
gaps and all residue conditions. It does not assert a spread
or cancellation of the resulting nonzero moduli.

## 1. Choice of banks and the smaller physical diagonal

At a putative extremal height, use the
[primitive reduction](polylog-friable-energy-primitive-envelope.md)
to obtain one coefficient cell and globally disjoint prime palettes
for the four slots, with subpower loss. Apply Cauchy across
\(F_1F_2\) and \(F_3F_4\) in the literal four-color integral.
One two-color product Gram
\[
       E_{12}=\int |F_1(\theta)|^2|F_2(\theta)|^2\,d\theta
\]
is then at least the retained energy. Here the two prime colors
and the removed fixed coefficients are kept, so a mark in one
color is always coprime to roots of the other color. The auxiliary
word inventory in this Gram repeats two roles; it is not
identified with the original four-color inventory.

Use genuine divisors \(q\asymp Q=T^a\) and \(r\asymp R=T^b\)
from the respective fixed colors (dyadic stretches by \(y\) are
subpower), and decompose each same \(F_i\) into marked polynomials
with positive weights \(1/(\#\text{allowed marks on its root})\).
The actual long private squarefree parts guarantee each root
can be marked by a greedy prime prefix. Put \(D_0=QR\)
and \(D=qr=D_0T^{o(1)}\).
Their label counts are \(B_1\le Q^{1/3+o(1)}\),
\(B_2\le R^{1/3+o(1)}\).
Pointwise two-bank Cauchy and positivity imply there is a
single actual choice \(q,r\) with marked Gram
\[
   G(q,r)=\int |F_{1,q}(\theta)|^2|F_{2,r}(\theta)|^2\,d\theta
        \ \ge\ E_{12} /(B_1^2B_2^2)
        \ \ge\ E_{12} D^{-2/3-o(1)}.
\]
Let the marked polynomials be temporarily bounded by the
unweighted corresponding root slices (only in the nonnegative
coefficient ledger, never as a pointwise complex comparison).
In both the weighted and unweighted selected Gram the physical
zero-gap term is bounded by the **marked** diagonal
\[
       N_{1,q}N_{2,r}\ll T^{2/3+o(1)}D^{-1/3}.
\]
Consequently, if \(E_{12}\ge T^{\beta-o(1)}\),
\(D\le T^{3\beta-2-\epsilon}\), the genuine nonzero-gap mass
in this selected Gram is \(\gg E_{12}D^{-2/3-o(1)}\).
For \(\beta\) near \(3/4\), the total native scale approaches
\(T^{1/4}\), not \(T^{1/8}\). The latter would result from
incorrectly subtracting the full unmarked diagonal first.

Each counted record has actual nonzero \(h=a-c=d-b\) with
\(D\mid h\), where \(q\mid a,c\) and \(r\mid b,d\).
Both \(a,c\) are units at \(r\), and both \(b,d\) are units
at \(q\). Thus the same literal cross-bank cofactors satisfy
\(a/q-c/q=r\ell,\ d/r-b/r=q\ell\) with the required unit
conditions and actual \(\ell=h/D\). No common-gcd substitution
or independently sampled cofactor image was used.
A short-gap subset \(|h|\le H\) is at most
\(T^{2/3+o(1)}D^{-1/3}(1+H/D)^{1/3}\), by an actual AP
bound for the first pair and the stock cap on the other pair.
Hence one may additionally keep \(|h|>T^{3\beta-2-\epsilon'}\)
for suitable fixed slack.

For the external real paired correlation
\(I_{12}(t)=\int |F_1(\theta)|^2|F_2(\theta+t)|^2\,d\theta\),
put \(N_1N_2\) for its true zero Fourier coefficient.
The exact **diagonal-subtracted** grid identity gives
\[
 \sum_{j=1}^{D-1}\big(I_{12}(j/D)-N_1N_2\big)
   =D\sum_{\substack{h\ne0\\D\mid h}}r_1(h)r_2(h)
        -(E_{12}-N_1N_2).
\]
The selected marked records are a positive lower bound
for the sum over nonzero \(h\) here. Thus there is genuinely
positive excess at nonprincipal real shifts, even in the
range where the marked nonzero amount is smaller than
\(N_1N_2\). This does not assert a pointwise relation
between marked and unmarked Fourier polynomials.

## 2. Add an ordinary prime on the same literal gap

Let \(P=T^\nu\) with \(\nu>0\) fixed, and take the ordinary
primes \(p\asymp P\), all larger than the smooth cutoff.
For each \(p\), before selecting any \(q,r\), average the
true nonnegative paired integrals over \(j/p\).
The \(j=0\) term gives at least \(E_{12}/p\).
Apply the two-bank Cauchy inequality pointwise with the
actual arguments \(\theta,\theta+j/p\), then sum over
\(j\) and over the prime bank. Choose **one common** \(q,r\)
after these sums. Orthogonality now gives a genuinely marked
mass on the same \(h\) with \(D\mid h\) and actual \(p\mid h\),
summed over \(p\), of at least
\[
          E_{12} D^{-2/3-o(1)}\sum_{p\asymp P}1/p.
\]
Its \(h=0\) part is at most the marked diagonal times the
number of these primes. It is negligible if
\(D P^3\le T^{3\beta-2-\epsilon}\). Remove it. For nonzero
\(h\) the number of prime labels is \(O_\nu(1)\) by direct
divisor counting, and hence this yields
\(E_{12}D^{-2/3-o(1)}\) distinct weighted nonzero marked
records with a genuine ordinary divisor label from the bank.
All true roots are units at this extra ordinary prime.
Moreover \(1\le v_p(h)\le O_\nu(1)\), so a single actual
depth can be retained at constant cost. This is not a
uniform distribution statement about \(h\), nor about
independent prime labels on different coordinate gaps.

At such marks, the cofactor pair ratios are both \(1\bmod p\)
and each is \(1\) modulo its opposite native bank. This
is an actual source for multiplicative tests on the same
real shift. It remains to bound its weighted paired
contribution by more than the current AP/elementary divisor
baseline. The resulting smooth and ordinary-denominator
budgets are too small to reach the external \(p\asymp T^{1/3}\)
reciprocal charts without a new argument.


## 3. Conditioning parity before the ordinary grid

For a fixed tuple of ordinary primes \(p_i>y\), a true root
can be marked so that its actual cofactor is a square
at every \(p_i\), without any claim about the distribution
of the root's prime factors in residue classes.
Classify its private prime factors by the vector of their
ordinary Legendre signs. Pair factors with the same vector,
leaving at most \(2^m\) singleton factors for \(m\) fixed
primes. Put all the singletons into the mark, and use whole
equal-vector pairs until crossing the mark threshold.
Every retained cofactor prime pair has product of signs
\(+1\), the starting singleton product is subpower, and
the final mark-width factor is only \(y^2\).
The actual mark labels can depend on the genuine prime
tuple before the pointwise positive grid argument; it
still selects one physical \(q,r\) after summing the labels.
If several ordinary prime banks are used, their product
inserts in place of \(P\) in the diagonal condition.

One may additionally restrict each pair of unit colors
to disjoint classes \(\{u,-u\}\bmod p\) at a selected
ordinary prime \(p\), before the ordinary grid argument.
For each initial literal four-color word with distinct
cross roots, only \(O(1)\) primes in a fixed polynomial
bank divide one of its literal cross sums or differences.
For most primes this loses \(o(E_{12})\) on the original
two-color unfiltered energy words (the same argument
uses the actual cross roots of that mixed Gram).
Randomly split the surviving classes \(\{u,-u\}\) into
two colors; a fixed split retains a positive fraction of
its clean unfiltered words. The resulting \(p\)-specific
root families have unit \(a+b,a-b\) in every later word.
Apply the positive grid **after** this trimming. This
does not compare a weighted \(p\)-filtered loss with the
original unfiltered density.

## 4. Anti-origin and origin for a true same-gap pair

For two actual auxiliary words sharing nonzero \(h\), write
\(a-c=b-d=h,\ A-C=B-D=h\). In the crossed order
\((a,b,d,c)\) and \((A,B,D,C)\), their real crossed shift
is \(2h\), not zero. The first form is
\[
         F=a(vw-1)+b(v-w)+h(w+1).
\]
Set \(J=aB-bA,\ r=a-b,\ t=A-B\).
The one-variable eliminant factors **over the integers**:
\[
           P(v)=(v+1)[J(v-1)+h(r-t)].
\]
The anti-origin \((-1,-1)\) is therefore a true integer
root for every auxiliary word, not a simulated modular lift.
At \(p\mid h\) and the \(a\pm b\) unit gates, both the
origin and anti-origin are regular charts.

At the origin put \(v=1+z,\ z\in p\mathbb Z\).
The other factor is a linear polynomial \(Jz+h(r-t)\),
so the exact root-count increment at level \(\ell\ge2\) is
\[
 p^{\ell-2}\mathbf1_{p^{\ell-1}\mid J}
       [p\mathbf1_{p^\ell\mid h(r-t)}
               -\mathbf1_{p^{\ell-1}\mid h(r-t)}].
\]
Use the normalization \(p^{-2\ell}\) from the
[deep Gram identity](polylog-friable-energy-deep-signed-gram.md).
If \(v_p(h)=e<\ell-1\), this means projectivity modulo
\(p^{\ell-1}\), with scale \(\lambda\equiv1\bmod
p^{\ell-1-e}\); the positive tier requires the next
scale digit to agree. At \(\ell=2\) and \(e=1\), put
\(W_{k,\lambda}\) for the actual weights at fixed
projective class \(k\) and physical scale \(\lambda\).
The origin covariance is
\[
                      p^{-4}\sum_k
               \left[p\sum_\lambda W_{k,\lambda}^2-W_k^2\right].
\]
The cofactor parity marking from section 3 fixes both
physical signs in each marked bank, so at most
\((p-1)/2\) scales occur per class. The displayed value
is therefore \(\ge p^{-4}\sum_k W_k^2\), in particular
\(\gg p^{-5}(\sum_k W_k)^2\).
If \(p^2\mid h\), its origin covariance is already
nonnegative with no half-scale restriction.

At the anti-origin write \(v=-1+z\), and put
\(C_0=h(r-t)-2J\). Now the roots solve \(z(Jz+C_0)=0\)
with \(z\in p\mathbb Z\). Their increment is nonnegative
at every odd-prime depth. Indeed if \(c=v_p(C_0)\le
d=v_p(J)\), roots in this disk count
\(p^{\min(\ell-1,c)}\). If \(c>d\), put \(\Delta=c-d>0\).
Up to level \(d+2\Delta\) the two roots lie in the same
admissible disk, counting
\(p^{\ell-\max(1,\lceil(\ell-d)/2\rceil)}\).
Thereafter they give two disks and \(2p^c\) roots.
A zero coefficient specializes to the linear, doubled
or identical-polynomial formula. At \(p^2\), in a
projective class \(p\mid J\) and \(p\mid C_0\), so this
chart alone has increment \(p-1\).
For nonprojective base lines at \(p^2\) the only roots
\(\pm1\) are simple and the Gram is zero; for projective
base lines the anti-origin positive increment already
offsets all potentially negative other base cells.
These are physical signed statements on the same actual
shift, not just absolute values of separate local averages.

The exact degeneracies are cheap on the true paired stock:
\(J=0\) forces the identical pair in the fixed-coefficient
disjoint palettes. If \(C_0=0\), then
\((a+c)(B+D)=(b+d)(A+C)\). At fixed \(h\), each pair
is injectively labelled by its true positive pair sum.
Choose \((a+c),(B+D)\); polynomial-height divisor bounds
give subpower choices for the other two sums. Thus the
exact \(C_0=0\) sector has diagonal order after summing the
same actual \(h\). The nonzero high-valuation modular
stock remains, and these positive local lower bounds
do not provide the missing globally normalized spectral
comparison.


## 5. A delayed chart with a second measured reading

For the uncrossed actual word \((a,b,c,d)\), put
\(V=v-1,\ W=w+1\), and retain the literal \(p^e\Vert h\),
\(e\ge1\). Its equation at \((1,-1)\) is
\[
       F=(-r+aW)V+hW .
\]
As \(r\) is a unit, all genuine roots in the chart have
\(V\in p^e\mathbb Z\). On this true solution tube put
\(V=p^e U\); the actual divided phase is
\(G=(-r+aW)U+(h/p^e)W\). At the cell
\(U=pu,W=pw\bmod p^2\) its normalized Ramanujan phase
is \(R_p(-ru+(h/p^e)w)\). The normalized two-word
Gram is exactly \(\mathbf 1_{r=t\bmod p}/(p-1)\):
the two linear forms are independent when \(r\ne t\bmod p\),
and identical and uniformly distributed otherwise.
This is a conditional normalization on the actual tube;
it does not assert that the original Haar probability of
the tube vanishes from the full-depth Gram. Its additive
phase is linear in the physical \(a,b\) and known \(h/p^e\),
so the chart can also be measured directly from these
literal readings. Together with full base projectivity
from the anti-origin or origin chart, \(r=t\bmod p\)
forces \((a,b)\equiv(A,B)\bmod p\). No independence
of these chart responses is assumed.

[Exact branch CI](https://github.com/Su-long-ai/math/actions/runs/49595985947/job/152725988641)
replayed 144 true same-nonzero-gap word pairs, 576 anti-origin
disks, 432 origin increments and 144 delayed Gram values;
30 of the full square-level Grams were strictly positive.
These check the local identities, not a global bound.


## 6. Synchronized primitive real sidebands, without \(p\mid h\)

First fix actual marks \(q,r\) in the positive unshifted
two-lane cover. Write \(D=qr\) and \(W_h=r_1(h)r_2(h)\)
for weighted words with the same literal difference \(h\).
The nonzero \(h\) marked supplier costs \(D^{2/3+o(1)}\)
as above. Fix a bounded collection of independent odd
ordinary primes with product \(P\) and all primes \(>y\).
For each lane split the already marked stock by its vector
of Legendre signs at these primes. The pointwise inequality
\(|\sum_{\sigma}F_\sigma|^2\le 2^k\sum_\sigma|F_\sigma|^2\)
in the unshifted positive integral picks one sign class
per lane with a fixed fraction of the marked energy.
The physical \(h=0\) terms are no larger than the previously
paid marked diagonal. One can first use divisor averaging
over each prime bank to make the \(p\mid h\) part an
arbitrarily small fraction of the **unsliced fixed-mark**
true nonzero stock; this loss remains negligible after
any fixed number of sign splits. No replacement by a
\(p\)-divisible shift is needed.

With the fixed signs and units, put
\(R_i(h,j)=\sum_{a-c=h} w_i(a)w_i(c)e(ja/P)\),
\(r_i(h)=R_i(h,0)\).
For a single prime \(p\), the exact **linear** common-numerator
identity is
\[
 \mathbb E_{t,j\in\mathbb F_p^\times}
    \chi(t)R_1(h,j)R_2(h,tj)
   = \frac{\chi(-1)p\,\sigma_1\sigma_2}{(p-1)^2}\,W_h .
\]
Indeed the inner \(j\)-sum is the exact primitive
Ramanujan factor at \(a+t b\); the principal part cancels on
summing \(\chi(t)\), and the remaining \(t=-a/b\) has the
fixed sign \(\chi(-1)\sigma_1\sigma_2\).
The product identity follows by CRT on the same physical
words and the same \(h\), summing unit \(j,t\bmod P\).
This supplies a linear signed source (after fixing a bounded number of primes) of size \(\asymp
\sum W_h/P\), rather than just a shifted square. Its
weighted \(t\)-receiver cannot be treated as independent of
the sign-sliced stock; nevertheless the formula is literal.

There is also a two-sided nonnegative aggregate after
removing both physical pair diagonals. The product of the
Legendre characters on the CRT factors equals its fixed
sign on a lane. As a function of the physical residue it
has Fourier support primitive at **all** the factors and
normalized \(L^2\) at most one. Fourier inversion and
Cauchy give
\[
                  \sum_{(j,P)=1}|R_i(h,j)|^2\ge r_i(h)^2 .
\]
At each offset the actual self-pair diagonal is
\(\sum_{a-c=h}(w_i(a)w_i(c))^2\le r_i(h)\).
If \(r_1(h),r_2(h)\gg P\), the sums on both sides stay
positive and each is \(\gg r_i(h)^2\) after subtracting
its own physical diagonal on every offset. The product of
these two aggregate lower bounds is valid even though
individual centered primitive terms need not be positive.
For actual rounded weights \(\le1\), the high-\(r_i\) sector
exists on one same-gap dyad: for \(h\ne0,\ D\mid h\) the
first-lane pair universe costs at most
\(T^{2/3+o(1)}q^{-2/3}r^{-1/3}\) by its actual cofactor
progression, and vice versa. Thus on a dyad retaining
\(T^{\beta-o(1)}D^{-2/3}\) supply each \(r_i\) is at least
\(T^{\beta-2/3-o(1)}\) times the own mark to power
\(-1/3\). At the target test \(\beta\) near \(3/4\), one
can choose the native marks and \(P\) small polynomial
with room, including \(r_i\gg P^2\) if needed to remove
boundedly many proper polynomial gates. For instance,
within each lane the nondiagonal cross coincidence has
\(A=a\pm h\) and costs \(O(r_i)\); the two globally
private lanes already have no full-height cross roots in
common. The argument uses \(h\ne0\) throughout.

These statements do not imply a matching large-conductor
upper. In real variables the linear phase before the signed
average is exactly
\[
 \int F_1(\theta+j/P)\overline{F_1(\theta)}
          F_2(-\theta+k/P)\overline{F_2(-\theta)}\,d\theta.
\]
Each of the four previously established small-denominator
arc integrals can be excluded by translated Hölder if the
arc power gain exceeds four times the tiny marker/sideband
loss. That only puts the four angles at a broad ordinary
denominator scale. It does not force their approximants
to be distinct in the narrower top window, and does not
convert a parity-sliced source into an unconditioned
mixed-character cancellation estimate.


### Three almost-coprime ordinary denominators on the same real integral

This gives an actual large-denominator transition, without
claiming an upper on it. Use one ordinary prime \(p\).
Choose it by the literal divisor average so almost all the
true marked words have every cross-lane \(a\pm b\) a unit.
A fixed random partition of the classes \(\{u,-u\}\bmod p\)
between lanes retains a positive proportion and enforces
these unit gates on all selected cross pairs. Split by
Legendre sign after this partition. Full orthogonality at
\(t=-1\) yields \(-W_h/(p-1)\) at every \(h\), because
\(a-b=0\bmod p\) is now forbidden. Removing this one \(t\)
from the signed average costs only \(O(\sum W_h/p^2)\).

Set \(L=T^{7/12+\eta}\) in the
[ordinary real arcs](polylog-friable-energy-real-ramanujan-arcs.md).
Let \(\mathcal B_p\) be the union of radius \(1/(qL)\)
arcs centered at reduced \(b/q\), \(q\le L,\ p\mid q\),
and all their translates by \(j/p\). This union is invariant
under these translates. If \(p^2\mid q\), translating only
permutes the original reduced \(q\) centers.
If \(q=pr,\ p\nmid r\), the extra centers are reduced parents
of denominator \(r\) with the narrower radius \(1/(prL)\).
The same ordinary Ramanujan upper in these two families
gives the unweighted stock fourth moment on
\(\mathcal B_p\) at most \(O(E/p+T^{3/4-\eta+o(1)})\);
it also applies to each actual weighted lane, using the
ambient \(E\) upper by coefficient positivity in the exact
literal full fourth moment. On this invariant exclusion
the full signed average can still complete its two Gauss
sums before integrating in \(\theta\). Consequently the
loss has one extra factor \(O(1/p)\). For the separately
removed \(t=-1\) term, the same \(1/p\) follows instead
from its averaging weight and translated Hölder inside
the invariant set. This exclusion beats the true marked
source if \(p\gg (qr)^{2/3}\) by a fixed factor in the
exponent and the arc off-zero error is small enough.

Separately exclude arcs of denominators \(q\le L T^{-\kappa}\)
for each of the four real factors. Their normalized fourth
moment is \(O(T^{-\kappa}E+T^{3/4-\eta+o(1)})\).
Translated Hölder loses at most one fourth of these
exponent margins in the signed integral; choose both
the marker and \(p\) exponents sufficiently small to
retain the actual lower bound. With any fixed \(\eta\)
and small \(\kappa\), this coexists with
\(p\gg(qr)^{2/3}\). Outside both exclusions, the three
angles \(\theta,\theta+j/p,\theta-tj/p\) for retained
\(j,t\ne0,\ t\ne-1\) have reduced \(p\)-free Dirichlet
approximants \(b_i/q_i\), \(LT^{-\kappa}<q_i\le L\).
Every pair of angles differs by a primitive \(p\)-shift.
Clearing denominators in their approximation difference
produces a nonzero integer of size \(\le2p\) divisible by
\(\gcd(q_i,q_j)\); nonzeroness follows already modulo \(p\).
In particular the three denominators are distinct. More
explicitly, if the two shifts from the base have numerators
\(j_1,j_2\bmod p\), choose consistent real lifts and put
\[
    K_i=p(b_iq_0-b_0q_i)-j_iq_iq_0\quad(i=1,2).
\]
The analogous determinant (K_{12}) from angles 1 and 2
also satisfies (|K_{12}|le 2p). The exact identities give
(K_{12}q_0-K_2q_1+K_1q_2=0), so all three coefficients
of this row are bounded by (2p).
This is a physical short row on three **ordinary**
denominators, not a smooth mark or a replacement for the
original native additive equation. Its current transfer is
an integrated signed approximation to the actual
same-\(h\) source; a \(\theta\)-mask is not termwise
literal \(h\)-orthogonality. A useful upper for these
almost-coprime coupled amplitudes is still missing.


At a wider ordinary \(p=T^\nu\), one can use only
\(p\)-invariant arc cuts. Take \(L=T^d\) with
\(d>7/12+\nu\), \(\nu<5/12\), and add to \(\mathcal B_p\)
the translation orbit of the low-denominator arcs
\(q\le cL/p\), \(c\) a small polynomial loss. When
\(p\nmid q\), translated centers have denominator \(pq\)
and unchanged radius \(p/(pqL)\); the \(q\) parents and
already \(p\)-divisible families cause no larger cost.
The diagonal is \(O(cE+E/p)\). The offzero
Ramanujan bound is \(O(pT^{4/3+o(1)}/L)\).
Complete Gauss sums on the invariant union exactly as
above, so there is no fourth-root loss for this broader
cut. The same \(t=-1\) subtraction is valid. Choosing
\(c\ll(q_{\rm mark}r_{\rm mark})^{-2/3}\) by a fixed
exponent and \(\nu\) small enough relative to the \(d\)
margin leaves genuine shifted angles with
\(q_i>cL/p\) and \(p\nmid q_i\). This extends the real
bridge but still does not force comparable amplitudes.

There is a true-cutoff obstruction to assuming comparable
amplitudes merely from the sideband identity. Choose a
genuine smooth narrow full-height stock \(U_0\) of
population \(T^{1/3+o(1)}\). At an ordinary prime
\(q_0\asymp L\) in the unpaid range, averaging a primitive
\(b/q_0\) retains a constant fraction of the actual
\(u\)'s in an arbitrarily small fixed phase interval about
zero. One may simultaneously pick \(b\) so most translates
by \(j/p\) miss low-denominator arcs, for a fixed polynomial
\(p\) with exponent less than the low-arc saving:
clearing denominators in each close contact gives
\(0<|K|\ll p\) and \(q\equiv K(bp)^{-1}\pmod{q_0}\);
as \(q_0\) is prime, each \(K\) allows a
\(O(T^{-\kappa+o(1)})\) fraction of \(b\)'s.
Choose \(p\) typical for the original stock by the ordinary
divisor average, then keep a single Legendre sign and equal
actual occupancy on at least \(p/T^{o(1)}\) residue classes.
This loses only a subpower population factor: apply the
collision bound inherited from \(U_0\) and bin the positive
occupancies dyadically. The fixed square multipliers
\(104^2,96^2,85^2,75^2\) have equal differences \(1600\)
and maximal ratio below two, so a sufficiently narrow
choice of the initial height gives genuine four-root
same-\(h\) stencils in the same dyad. On each lane the
base amplitude is nearly the full mass. By Parseval in
the balanced actual residues, however, the average square
over translates is \(T^{o(1)}N_i^2/p\), and only \(T^{o(1)}\)
translates can have comparable amplitude. The true Gauss
sideband mean is still exactly of parity scale \(N_i/\sqrt p\).
These exhibited stencils have a shared \(u\), not private
primitive roots, and do not have near-target energy.
They exclude the automatic comparable-peak inference,
not the unresolved primitive extremal receiver.

[Exact branch CI](https://github.com/Su-long-ai/math/actions/runs/49597673564/job/152731988813)
checked 291 literal primitive signed lane identities (78 with unit
nonzero (h)), and 32,188 actual three-denominator transitions
with 96,564 nonzero small determinants. This tests the local
finite arithmetic, not the asymptotic energy estimate.


### A genuine above-root-amplitude fan

There is a stronger consequence than existence of one
transition. On the retained fixed parity-sliced lane
stocks, take a dyadic real set \(\Omega\) with
\(|F_1|\asymp V\ge W_2\asymp |F_2|\) and mixed mass
\(E_\Omega\asymp|\Omega|V^2W_2^2\), retaining the
subpower-sized fraction given by ordinary dyadic
pigeonholing. As the coefficient weights are at most one,
\(V^2\gg E_\Omega/N_2\). Pointwise Gauss gives an average
of \(|F_1(\theta+j/p)|\) over primitive \(j\) of
size at least \(c V/\sqrt p\). Outputs below a sufficiently
small multiple of this scale contribute strictly less
than the source. The integral of outputs above \(V p^a\)
over \(\Omega\), averaged in \(j\), is at most
\(E/(V^3p^{3a})\), by translation and the ambient fourth
moment. Its ratio to \(|\Omega|V/\sqrt p\) is bounded by
\[
              (E/E_\Omega)(W_2/V)^2p^{1/2-3a}.
\]
Choose \(a>1/6\) with a fixed small margin absorbing the
actual mark loss. Shifted low-arc leakage is at most
\(|\Omega|^{3/4}I_{4,\rm low}^{1/4}\) by translated Hölder,
a relative error
\((I_{4,\rm low}/E_\Omega)^{1/4}(W_2/V)^{1/2}\sqrt p\).
Thus one may choose the ordinary \(p=T^\nu\), native marks
\(qr=T^\lambda\), and arc margins with
\(2\lambda/3<\nu\), \(\lambda\ll\nu\),
and \(\kappa,\eta>2\nu+2\lambda/3\) with room near
\(\beta=3/4\). Remove the invariant \(p\)-divisible
arc set as before. A positive fraction of the base
\(\theta\)'s in \(\Omega\) still have
\(\gg p^{1/2-a}\) distinct primitive offsets with
actual output between \(c V/\sqrt p\) and \(V p^a\)
and outside all the paid shifted arcs. For
\(\beta>2/3+2\lambda/3+\nu\), the lower amplitude is
polynomially above \(T^{1/6}\), the square-root population
scale. Their ordinary rational approximant denominators
are pairwise distinct, \(p\)-free, and have pairwise gcd
at most \(2p\) by the same determinant argument.
This is a fan on one fixed chosen actual parity-lane
stock for that \(p\), not a fan on the unconditioned
original stock or of amplitudes comparable to \(V\).
Neither geometry alone nor the currently available
unshifted quadratic-twist bound rules it out at target
energy.
