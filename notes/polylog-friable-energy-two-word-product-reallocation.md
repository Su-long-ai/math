# Two-word multiplicative reallocation of strict smooth words

20 December 2026 UTC. A two-word off-diagonal bound, not a growing
moment bound or a proof of S01.

Let \(V^{c_0}\le H\le V\), with \(c_0>0\) fixed, and freeze
\(y\ll(\log V)^{3/2}\). A word is an ordered quadruple of genuine
positive squarefree \(y\)-smooth roots in \([cH,H]\), for fixed
\(c>0\), satisfying the strict same-difference equation and the
original cross-shore coprimality gate. Use slot order
\((x,x+h,x+k,x+h+k)\) with \(h,k>0\), and write its equation as
\(\sum_i\epsilon_i X_i=0\), with \(\epsilon=(+,-,-,+)\). The
different words below need not have the same \(h\) or \(k\).

**Claim.** The number of actual \((X,Y,U,W)\) with
\(X_iY_i=U_iW_i\) for all four slots and
\((U,W)\notin\{(X,Y),(Y,X)\}\) is at most \(H^{11/6+o(1)}\).
There is no coprimality requirement between the four slot
products. If the factor matrix in the proof has a zero
two-by-two minor the bound improves to \(H^{5/3+o(1)}\).
The two excluded allocations are the exact ordered original
allocation and its *global* word swap; the claim may count
partial whole-slot switches.

## 1. Actual factors and the zero minor

Slot by slot write
\[
  X_i=m_i g_i,\quad Y_i=n_i j_i,\quad
  U_i=n_i g_i,\quad W_i=m_i j_i,\qquad (m_i,n_i)=1 .
\]
Here \(g_i=(X_i,U_i)\), so these are actual positive smooth
factors and the assignment is unique. The planes
\(P=\operatorname{span}(m,n)\) and \(Q=\operatorname{span}(g,j)\)
are sign-orthogonal: \(\operatorname{diag}(\epsilon)Q=P^\perp\).
In an off-diagonal allocation both are two-dimensional. If
\(m,n\) are proportional, \(U\) is a positive rational multiple
of \(X\), and primitivity of the actual words forces equality,
and hence \(W=Y\). If \(g,j\) are proportional the same argument
gives the global swap. Each factor row is also primitive,
because a common divisor of the row divides all four roots of
one actual word.

If a minor at slots \(i,j\) of \((m,n)\) is zero, reduced ratios
give \(m_i=m_j=M,\ n_i=n_j=N\). The complementary minor of
\((g,j)\) is zero by primitive exterior duality. Thus on the
other slots \(k,l\) there are \(g_s=A u_s,\ j_s=B u_s\) with
\((A,B)=1\). On \(I=\{i,j\}\) the alternative is obtained by
multiplying \(X\) by \(N/M\) and \(Y\) by \(M/N\). On the
complement it exchanges the two words, with multipliers
\(A/B\) and \(B/A\), respectively. For
\(S_X=\sum_{s\in I}\epsilon_s X_s\) and \(S_Y\) defined the
same way, the original and alternative equations force
\[
                       S_Y=\frac{NB}{MA}S_X.
\]

Fix \(X\) by three genuine smooth coordinates at cost
\(H^{1+o(1)}\). Then \(M,A\) are divisor-many choices from the
respective true pair gcds of \(X\). For fixed smooth \(N,B\),
the two roots of \(Y\) in \(I\) are divisible by \(N\), and
the other two by \(B\). Choose one smooth quotient on each
side and recover the other by the actual signed sums
\(S_Y,-S_Y\). The remaining choices cost
\(H^{o(1)}(H/N)^{1/3}(H/B)^{1/3}\), including the original
sign constraints. The alternative words are then fixed by
the displayed rules. Each harmonic menu
\(\sum_{d\le H,\ d\ y\text{-smooth}}d^{-1/3}\) is \(H^{o(1)}\)
by the frozen Euler product. This proves the improved bound.

## 2. Six nonzero minors: smooth plane and quotient counts

Take dyads \(m_i,n_i\asymp H^{a_i}\); indeed their ratios
are bounded above and below by the actual macro root bounds.
Then \(g_i,j_i\asymp H^{1-a_i}\). All scales are genuine;
there are only polylogarithmically many choices. We may
exchange the bookkeeping roles of \(P,Q\) and sort coordinates
so \(A_0=\sum_i a_i\ge2\), \(a_1\le\cdots\le a_4\); every
projection onto two coordinates is injective in either plane
by the six nonzero complementary minors. Put
\(x_*=a_1+a_2,\ y_*=a_3+a_4\).

For \(P\) scale coordinate \(i\) by \(H^{-a_i}\), and for
\(Q\) by \(H^{a_i-1}\). Write the respective covolumes of
the scaled saturated integer lattices as \(H^{-z},H^{-w}\).
The primitive wedges are complementary up to signs, so
\(H^{-w}=H^{A_0-2}H^{-z}\), that is,
\(w=z+2-A_0\). Both covolumes are \(O(1)\) by the two actual
short independent vectors in their respective scaled boxes.

Use the [proper rank-two cap](polylog-friable-energy-proper-box-short-flag-recursion.md#1-statement-and-geometric-convention)
in the [projected lattice argument](polylog-friable-energy-affine-plucker-content-slices.md#1-uniform-translated-lattice-slices),
with the two actual side lengths \(N_1,N_2\). In brief, project
to a largest **scaled** minor, so the projected scaled
covolume is comparable to the original one. A reduced basis
in the scaled rectangle covers its integer points by
coefficient ranges of product size \(O(1+N_1N_2/B_0)\),
where \(B_0\) is the unscaled integer projection index.
If the least vertical period \(d\le N_2\), the horizontal
step \(B_0/d\) and the vertical period give successive true
AP caps. If \(d>N_2\), cut the coefficient rectangle into
a bounded number of pieces of vertical diameter below \(d\)
so their horizontal projections are proper integer boxes.
These arguments count actual smooth coordinates and apply
even to very unequal side lengths. Thus one factor vector
in each plane costs at most \(H^{\mu+o(1)}\) or \(H^{\nu+o(1)}\),
where the other option uses its two shortest coordinate
scales, and
\[
 \mu=\min(x_*/3,7z/17),\qquad
 \nu=\min((2-y_*)/3,7w/17).
\]
Here bounded scale constants can be included in the
\(o(1)\) exponents.

Fixing both genuine vectors in either plane determines the
other plane. The two counts have exponents
\(2(4-A_0)/3+2\mu\) and \(2A_0/3+2\nu\). If neither is at
most \(11/6\), then
\[
     x_*>3/4,\qquad y_*<5/4,\qquad z>17(4A_0-5)/84.
\]
Choose instead just the true primitive anchor \(m\) at cost
\(H^{A_0/3+o(1)}\). Its scaled norm is \(\asymp1\). A
saturated plane through \(m\) has a primitive projected line
in the quotient lattice obtained by projecting off the
scaled anchor. Its primitive generator has length
\(\asymp H^{-z}\). For the span of short quotient vectors
of rank \(r\), lift a basis to integer vectors and adjoin
\(m\): its determinant is the scaled \((r+1)\)-wedge norm
divided by the scaled norm of \(m\). For rank two, the
integer three-wedge normal annihilates the **positive**
\(m\), so it has at least two nonzero components. At least
one such component omits a coordinate with exponent at
least \(a_2\), giving determinant \(\gg H^{-(A_0-a_2)}\).
For rank three the lower bound is \(\gg H^{-A_0}\).
The rank-one case has at most two oriented primitive
vectors. Counting in a ball of radius \(O(H^{-z})\), using
the successive minima in the actual occupied rank, gives
at most \(H^{\max(0,A_0-a_2-2z,A_0-3z)+o(1)}\) planes.

The remaining three factor vectors therefore cost, including
the anchor and planes, an exponent of at most
\[
 A_0/3+\mu+2\nu+\max(0,A_0-a_2-2z,A_0-3z).
\]
The zero branch is at most \((4+2x_*-y_*)/3\le 7/4\).
On the other two branches use \(\mu\le7z/17\),
\(\nu\le7w/17\), \(a_2\ge3/8\) and the stated lower bound
on \(z\). The resulting affine bounds decrease with \(A_0\ge2\);
at \(A_0=2\) they are \(307/168\) and \(67/42\), respectively.
Both are below \(11/6\). This pays every dyad and proves
the claim.

## 3. Weight and scope

For \(L=\log V,\ t\asymp L^{-.067}\), weight each of the
sixteen actual roots by \(f(n)=t^{\omega(n)}\). Their macro
heights give a total weight at most
\(H^{-16(.044666\ldots)+o(1)}\) per witness, so the weighted
off-diagonal count is at most \(H^{1.118666\ldots+o(1)}\).
There are no auxiliary factor weights. For the *product of
four wordwise* support-union weights, let \(\Omega_P\) be
the product of primes in at least two slot products
\(X_iY_i\). The four real gates give at most four discounted
occurrences per such prime (one per word). If
\(\Omega_P\le H^{.05}\), the correction is at most
\(H^{.0134+o(1)}\) by the primorial bound for
\(\omega(\Omega_P)\). This is **not** a replacement by a
single support union across all sixteen roots.

This is an absolute two-word reallocation bound. It neither
bounds a growing-order allocation fibre nor shows that such
a fibre factors into two-word moves, and it does not provide
the relative estimate for the actual 870a denominator.

## 4. Isolation from a distinct word with one small exchange LCM

This is a count of original strict words admitting a genuine nearby
comparison word in the multiplicative sense defined here. It does not
require an auxiliary product reallocation \(X_iY_i=U_iW_i\).

Use the same frozen cutoff and signs. Let \(A_B(T)\) be the actual
squarefree stock through \(T\) supported on \(B\), and \(N_B(T)\) its size.
For two distinct actual strict words \(X,Z\), each through \(H\), put
\[
 r_i=Z_i/X_i=u_i/v_i\quad ((u_i,v_i)=1),\qquad
 D(X,Z)=\operatorname{lcm}(u_1,v_1,\ldots,u_4,v_4).
\]
The physical differences of \(X,Z\) may differ. This is one actual
integer: in the squarefree case its primes are precisely those whose
membership changes in at least one aligned coordinate. Given a fixed
\(0<\rho<1\), the number of ordered pairs with \(D(X,Z)\le H^\rho\)
is at most
\[
 H^{o(1)}N_B(H)^2 N_B(H^\rho)
\]
if both words belong to \(A_B(H)\). If only \(X\) belongs to \(A_B(H)\)
and \(Z\) is allowed anywhere in the full squarefree frozen smooth stock
through \(H\), the upper bound is \(N_B(H)^2 H^{\rho/3+o(1)}\).
In particular the same bounds hold for the original words \(X\) with
at least one such \(Z\), counted once each. In the unweighted full
frozen stock this gives \(H^{2/3+\rho/3+o(1)}\), strictly below
\(H^{3/4}\) for \(\rho<1/4\).

Indeed the reduced numerators and denominators are squarefree and
smooth, and supported on \(B\) when both words are. The LCM therefore
belongs to the indicated genuine stock. For fixed \(D\) the ratio
vector has at most \(\tau(D)^8=H^{o(1)}\) choices. The two equations
for \(X\) have rows \((\epsilon_i)\) and \((\epsilon_i r_i)\).
If the ratios are not all equal, choose two columns with nonzero
minor as the pivots; the values in the other two slots may be
enumerated in the real stock, and the pivot roots and all of \(Z\)
are then uniquely determined. Nonintegral or inadmissible solutions
are not counted. If all ratios equal a reduced \(u/v\), integrality
forces \(v\mid\gcd_i X_i=1\), and then \(u\mid\gcd_i Z_i=1\).
Both overall gcds are one by the original cross-shore gates. This
leaves only \(Z=X\), already excluded.

### Two uses in the original finite norm

In the squarefree clock let \(L=\log V\), \(t=L^{-b}\), and
\(\alpha=(1-2b)/3\). On the same uniform sparse Rankin event the
exponents are \((2+\rho)\alpha\) and \(2\alpha+\rho/3\), respectively,
up to arbitrarily small fixed slack. For clarity, at each actual
time take the Rankin exponent \(\alpha+\eta\), with fixed small
\(\eta>0\). The sum \(\sum_{p\in B}\log(1+p^{-\alpha-\eta})\) has
mean \(O(L^{1-3\eta/2})\) and bounded independent summands before
reciprocal normalization. An exponential moment bounds the chance it
exceeds any fixed positive multiple of \(L\) by \(\exp(-\Omega(L))\).
Thus the same event bounds both sizes for every actual \(H\) in the
macro range; no independence between the two words is asserted.

With the original \(\lambda=.748\) and \(X_B\), the following choices
pay the **marked original words**, not necessarily all ordered pairs:
\[
\begin{array}{c|c|c|c}
 b & \text{actual }Q_B(H)\text{ condition}
   & \rho\text{ (same }B\text{)} &\rho\text{ (full frozen comparison)}\\
[.0899,.0901]&\text{none}&.73&.60\\
[.0669,.0671]&Q_B(H)\ge H^{.81865}&.83&.72
\end{array}
\]
The worst exponents, before the small slack, are respectively
\((.746382,.7468)\) and \((.817115334,.817466667)\).
In the first line use \(X_B\ge1\) and integrate over the original
macro height range. In the second the good-event count is a fixed
power smaller than the actual \(Q_B(H)\) at the same height.
Use \(\int Q_B(H)H^{-1-\lambda}\,dH/X_B\le1\) directly,
without a future interval beyond \(V\). On the bad event only the
marked original words, dominated by \(Q_B\), are charged to this
inequality; the comparison pair count is not dominated by \(Q_B\).

This joint LCM is not the width of the prime bins in the
[literal top-prime swaps](polylog-friable-energy-prime-swap-phase.md)
or the [near-top-prime bank](polylog-friable-energy-strict-singleton-band-feedback.md#19-a-top-prime-dictionary-determined-by-earlier-actual-roots):
changed primes need not lie close in size or in the top band, but
the comparison must itself be a genuine integer word. Nor is it an
ordinary same-gap twin condition. For two distinct primitive books
\((a,a+h),(c,c+h)\) at the same real \(h\), the two matching gcds
are coprime and their product divides \(c-a\). The reduced
denominators from the first book are coprime, so their LCM is at
least \(a(a+h)/H\). This already exceeds the cutoffs in the table
when both first-book roots are at least \(H^{.999}\).

For a finite arithmetic check, at \(H=262144,\ V=H^2,\ y=124\),
the strict squarefree words
\((8342,8989,34662,35309)\) and \((25026,98879,173310,247163)\)
have actual differences \(647\) and \(73853\). Their ratios in slot
order are \((3,11,5,7)\), so \(D=1155\); the first word has all
within-word pair gcds at most \(2\). The actual \(B\) can contain
the union of the prime supports of these eight roots. This checks
only that the arithmetic predicate can occur. It gives no clock
or \(Q_B\) assertion and no asymptotic coverage.

After removing the indicated marked words the corresponding source
is isolated at that exchange scale. Nothing forces two words in a
general thick tail to fall within that scale. This does not pay the
thick tail or prove S01.

### Isolation in three slots, with the fourth slot unrestricted multiplicatively

There is a stronger projection statement for the low same-shore-gcd
family. Keep the same physical words \(X,Z\) in the same actual
squarefree \(B\). Pick three aligned slots, and label the omitted slot
\(4\) for this argument, retaining every original sign and shore.
Require the two omitted roots to be at least \(H^{.999}\) and every
same-shore pair gcd in **each** word to be at most \(H^\zeta\),
\(\zeta=.00003\). No lower height bound is imposed on the three
revealed slots. Mark an original word if a distinct such comparison
word exists with
\[
       M=\operatorname{lcm}_{i\le3}(u_i,v_i)\le H^\sigma ,
       \qquad Z_i/X_i=u_i/v_i\quad ((u_i,v_i)=1).
\]
In the two clock bands of the preceding table, this marking is paid
at \(\sigma=.046\) (no \(Q_B\) condition) and \(\sigma=.080\)
(\(Q_B(H)\ge H^{.81865}\)), respectively. The fourth ratio need not
be small. The comparison belongs to this actual low-gcd family; a
comparison outside the family is not silently replaced by one inside.

Write \(D=D(X,Z)\), and first use the preceding result for
\(D\le H^\rho\), with \(\rho=.73\) or \(.83\) in the respective
bands. For \(D>H^\rho\) put
\[
 g=(X_4,Z_4),\qquad K=(M,g),\qquad J_0=(M,X_4Z_4/g^2).
\]
Squarefreeness gives \(D=M X_4Z_4/(g^2 J_0)\).
A prime of \(K\) divides both omitted roots and changes at least
one of the three revealed coordinates. In one of the words it
therefore divides both the omitted root and a revealed root.
The cross-shore gate allows just the sole revealed slot on that
same shore, so \(K\le H^{2\zeta}\). In particular
\[
       \frac{g K J_0}{M}
       =K\sqrt{\frac{g^2 J_0}{M}}\sqrt{\frac{J_0}{M}}
       \le H^{1-\rho/2+2\zeta}.
\]
The left side is a positive rational **weight factor**, not an
integer label. No menu is taken for it. The bound uses the actual
integer divisor \(J_0\mid M\), the exact formula for \(D\), and
\(X_4Z_4\le H^2\).

For \(i\le3\) remove all primes of \(M\) from \(X_i\) and \(Z_i\);
their common stripped root is \(a_i=X_i/d_i\), \(d_i=(X_i,M)\).
Remove the same primes from the two omitted roots as well. The
literal support union is exactly the primes of \(M\) together with
the supports of these **five** stripped roots. Outside \(M\) there
are just three potentially nontrivial pair gcds other than between
the omitted roots: one among the revealed roots, and one between
each omitted root and its same-shore revealed root. The former three
are bounded by \(H^\zeta\) from the original gates in the two
words; the omitted gcd outside \(M\) is \(g/K\). The product of the
two omitted parts removed in \(M\) is \(K^2J_0\). Consequently, at
fixed time, bounding the literal union probability by the power
\(\operatorname{rad}(\prod X_iZ_i)^{-s+o(1)}\) first, \(s=2b/3\),
gives the upper weight
\[
 H^{3s\zeta+o(1)}
 \left(\prod_{i\le3} a_i^{-s}\right)(X_4Z_4)^{-s}
       (g K J_0/M)^s .
\]
This bound is on the probability that both words are in the same
\(B\). In the subsequent deterministic enumeration the seed weights
are **power weights** \(a_i^{-s}\), not new Bernoulli flags.

For fixed \(M\) the true ratios and the \(d_i\mid M\) cost
\(H^{o(1)}\). In genuine dyads \(U_i/2<X_i\le U_i\le H\),
\[
 M\le\prod_{i\le3}u_i v_i
     \le \frac{8H^3}{U_1U_2U_3}\left(\prod_{i\le3}v_i\right)^2,
       \qquad v_i\mid d_i .
\]
Thus \(\prod_{i\le3}(U_i/d_i)\ll H^3 M^{-1/2}\).
Frozen weighted Rankin on the three **actual** ranges
\(a_i\le U_i/d_i\) costs \(H^{3\alpha+o(1)}M^{-\alpha/2}\).
Each omitted root is uniquely recovered by its original integer
equation after the ratios and three seeds are fixed. Its macro
lower bound pays the corresponding power weight above. The
weighted full-frozen menu of \(M\le H^\sigma\) costs
\(H^{\sigma(1/3-\alpha/2)+o(1)}\).
The absolute expected marked count on \(D>H^\rho\) thus has exponent
at most
\[
 3\alpha-2s(.999)+s(1-\rho/2+5\zeta)
                    +\sigma(1/3-\alpha/2)+o(1).
\]
The worst values are \(.747564990\) at \((b,\rho,\sigma)=(.0899,.73,.046)\)
and \(.818304224\) at \((.0669,.83,.080)\), with strict margins.

The first band uses \(X_B\ge1\). In the second, *before* taking
expectation, on the same real \(Q_B(H)\ge H^{.81865}\) state use
\[
       X_B\ge Q_B(H)\int_H^V T^{-1-\lambda}\,dT
            =Q_B(H)H^{-\lambda}\bigl(1-(H/V)^\lambda\bigr)/\lambda .
\]
This follows from monotonicity of the actual \(Q_B(T)\). The
reciprocal boundary factor integrates at cost \(O(\log V)\)
up to \(V(1-V^{-4})\). On the final sliver the original marked
word count is at most \(O(V^3)\) and \(X_B\ge1\).
The good-stock exception accounting from the preceding result is
needed only for its \(D\le H^\rho\) branch; there it concerns
original marked words, not the comparison pair count.

For finite arithmetic separation take \(H=2^{20}\), \(V=H^3\),
\(y=268\), and the two actual squarefree words
\((2173,521489,526103,1045419)\) and
\((6519,521489,526103,1041073)\). Each has all six pair gcds one.
Omitting the last slot gives \(M=3<H^{.080}\), whereas
\(D=1088357494587>H^{.83}\); both omitted roots exceed \(H^{.999}\).
This distinguishes the projected gate from the all-slot gate,
without asserting a clock or \(Q_B\) state or asymptotic coverage.
No existence of a projected neighbor is forced in the general
thick tail, and this does not prove S01.

### A small numerator of the actual total-product ratio

There is a different count when the two words have a small reduced
total-product numerator, including exact equality of the total products.
Keep the same actual strict words \(X\ne Z\) in the same squarefree
\(B\) through \(H\), with the same signed slot convention. The physical
differences of \(X\) and \(Z\) need not agree. Write
\[
 Z_i/X_i=e_i/d_i,\qquad (e_i,d_i)=1,\qquad
 \frac{\prod_i Z_i}{\prod_i X_i}=\frac{A}{C},\qquad (A,C)=1.
\]
Require \(A\le H^\mu\), and require that some two actual slots \(i,j\)
have \(e_i/d_i\ne e_j/d_j\) and \(d_id_j\le H^\Delta\). For fixed
\(\mu,\Delta\ge0\), in the original sparse clock, the ordered-pair
count on a simultaneous good palette is
\[
                  \ll_\xi V^\xi H^{\alpha(2+\mu+\Delta)}
\]
for any prescribed fixed \(\xi>0\), with the good event chosen for that
slack. This also bounds the number of original words marked by at least
one such real comparison.

**The true product and pivot menus.** Fix the four actual denominators
\(d_i\) in dyads \(D_i/2<d_i\le D_i\), then fix \(A\). The numerator
\(A\) is smooth in the same \(B\), but need not be squarefree. Use the
full smooth Rankin menu for it. This has the same exponent \(\alpha\):
for any fixed small \(\eta>0\), the logarithm of the full Euler product
\(\prod_{p\in B}(1-p^{-\alpha-\eta})^{-1}\) has expectation \(o(L)\)
in the sparse clock. Its independent bounded summands give an
exponentially small probability of exceeding any fixed positive
multiple of \(L=\log V\). In particular this yields
\(N_B^{\rm all}(T)\ll_\tau V^\tau T^\alpha\) simultaneously over the
polynomial ranges used here, for arbitrarily small fixed \(\tau>0\).
No independence between the two words is used.

Since \(C\mid\prod_i d_i\) and \(\prod_i e_i=A\prod_i d_i/C\), the
denominator \(C\) and the ordered four numerators \(e_i\) then cost
only \(H^{o(1)}\) choices, by the ordinary divisor bound. The hypothesis
that the two ratios differ gives a nonzero minor in the actual rows
\((\epsilon_i d_i)_i,(\epsilon_i e_i)_i\). With
\(w_i=\gcd(X_i,Z_i)\), these are two linear equations for the true
\(w_i\). The two nonpivot \(w_l,w_m\) lie in the same smooth stock through
\(H/d_l,H/d_m\), respectively. Choose them in those shorter heights
and solve uniquely for the pivot values. Discard nonintegral or
inadmissible outputs. If all ratios had been equal, the two overall
gcds being one would force the common ratio to be one and \(Z=X\).
In a dyad with the required pivot, \(D_iD_j\le4H^\Delta\).
The four \(d\)-menus and the two shortened free-root menus thus cost,
apart from the prescribed slack,
\[
 \left(\prod_s D_s^\alpha\right)
       (H/D_l)^\alpha(H/D_m)^\alpha
                 =H^{2\alpha}(D_iD_j)^\alpha.
\]
The \(A\)-menu costs \(H^{\alpha\mu}\); the finitely many pivots and
\(O((1+\log H)^4)\) dyads are absorbed in the slack.

For example, in the clock \(b\in[.0669,.0671]\), take both pivot
denominators at most \(H^{.25}\), so \(\Delta=.50\). Exact equal total
products have \(\mu=0\) and exponent at most \(.721833334\).
Allowing \(A\le H^{.08}\) gives \(.744932\). Both are strictly below
\(\lambda=.748\) with slack, without a \(Q_B\) gate. On the good event
integrate the marked original count over the original macro range
with \(H^{-1-\lambda}dH/X_B\), using \(X_B\ge1\).
On the exponentially rare bad event charge only the marked original
words by \(\int Q_B\,d\nu/X_B\le1\), not the comparison pair count.

The numerator menu and the short nonpivot heights, rather than a
bound on the joint exchange LCM, are used here. The four-word
slotwise reallocation earlier in this note has a different hypothesis:
putting the two words into a global swap gives exactly its excluded
trivial allocation. For an arithmetic separation from the LCM gates,
take \(H=101895\), \(V=H^2\), \(y=\lfloor(\log V)^{3/2}\rfloor=110\)
and the two words
\[
 X=(609,22847,6305,28543),\qquad Z=(957,14539,8245,21827).
\]
Each word is squarefree and pairwise coprime, with all eight roots
in the same cutoff. The respective actual shifts are \(22238\) and
\(13582\). The aligned ratios have denominators \((7,11,13,17)\)
and numerators \((11,7,17,13)\), so \(A=C=1\). The joint LCM and every
aligned three-slot LCM are \(17017>H^{.83}\).
This checks the arithmetic predicates for these comparisons only;
it gives no asymptotic coverage, no forced comparison for the
remaining words, and no proof of S01.

