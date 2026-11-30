# Dual heavy scores and the penalized long-pitch carrier cut

This is an independent route for the pure-cube scalar eighth moment.
A heavy score slice has forced additive energy, and its nearly maximal
multiplicity branch cannot be carried by one dense arithmetic progression
on a penalized extremizer. No general rank-one carrier or eighth-moment
upper bound is proved.

## 1. A dual bound at the fifth-power threshold

Let \(B\) be \(N\) actual roots of polynomial height in \(N\), put
\(F(\beta)=\sum_{x\in B}e(\beta x^3)\), let \(r(t)\) be the ordered
four-positive-root cube-sum multiplicity and \(T_B=\sum_t r(t)^2=\int|F|^8\).
For any finite score set \(S\) put \(I(S)=\sum_{t\in S}r(t)\).
Hölder and interpolation between \(L^4\) and \(L^8\) give
\[
 I(S)\le \|F\|_{16/3}^{\,4}\|\widehat{1_S}\|_4
       \le \left(\int |F|^4\right)^{1/2}T_B^{1/4}
               E_+(S)^{1/4}
       \ll_\eta N^{1+\eta}T_B^{1/4}E_+(S)^{1/4}.        \tag{1}
\]
The last input is just the nonzero binary cube difference divisor
bound and the zero diagonal. This inequality also applies to a
nonnegative weight on \(S\), with the corresponding weighted
additive energy in place of \(E_+(S)\); replace \(1_S\) by that
weight in the same Hölder calculation.

For a dyadic score slice \(R\le r(t)\le 2R\) on \(S\), this yields
\[
 E_+(S)\gg_\eta N^{-4\eta}\frac{R^4|S|^4}{N^4T_B}.        \tag{2}
\]
In particular when \(R^2|S|\ge T_B N^{-\epsilon}\), the right
side is at least
\(N^{-O(\epsilon+\eta)}(R/N^2)^2|S|^3\).
Thus a representative slice with \(R\ge N^{2-\epsilon}\)
has additive energy at least \(N^{-O(\epsilon+\eta)}|S|^3\).
By [Reiher--Schoen's Balog--Szemerédi--Gowers theorem](https://arxiv.org/abs/2308.10245),
one may pass to \(S'\subset S\) of size
\(|S|N^{-O(\epsilon+\eta)}\) and difference doubling
\(N^{O(\epsilon+\eta)}\). The new set still consists of the same
heavy levels and retains \(R^2|S'|\ge T_B N^{-O(\epsilon+\eta)}\).
Each of these levels has at least \(R\) actual two-pair
representations. By averaging over one actual outer ordered pair,
some fixed actual scalar pair sum \(c\) has
\(S'-c\) meeting \(B^3+B^3:=\{x^3+y^3:x,y\in B\}\) in
\(\gg_\eta (R/N^{2+\eta})|S'|\) distinct scores (binary sums
have divisor-bounded multiplicity).

This is structure on the **heavy score levels** themselves,
not a black-box structural assertion on all \(B^3+B^3\).
It does not force rank one, or imply that all dominant slices
have nearly maximal \(R\).

## 2. Growth-penalized extremizer and dyadic root block

Suppose an original \(A_0\subset[1,M_0]\) of size \(n_0\),
\(M_0\ll n_0^2\), satisfies \(T(A_0)\ge n_0^{5+\delta_0}\)
with fixed \(\delta_0>0\). Put \(\kappa=\delta_0/16\) and choose
a nonempty \(A\subset[1,M_0]\) maximizing
\[
             \frac{T(A)}{|A|^5(\max A)^\kappa}.
\]
Let \(n=|A|\) and \(T=T(A)\). This ratio is at least a constant
times \(n_0^{7\delta_0/8}\). Since \(n\le M_0\) and
\(T(A)\le n^7\) by fixing seven roots, \(T\ge n^{5+2\delta_1}\)
for large \(n_0\), where one may take \(\delta_1=\delta_0/8\);
also \(M_0\) has polynomial height in \(n\).

The key penalized inequality holds for **every** actual subset
\(C\subset A\cap g\mathbb Z\):
\[
 T(C)=T(C/g)\le T(A)(|C|/n)^5g^{-\kappa}.                \tag{3}
\]
Indeed \(C/g\) is another candidate in \([1,M_0]\), and its
maximum is at most \((\max A)/g\). Homogeneity is only used
here, so (3) is stated for pure cubes rather than arbitrary
fixed cubics. By scalar Fourier Hölder, exact eight-root
collisions having a prescribed slot from \(C\) and all other
slots from \(A\) number at most
\(T(C)^{1/8}T^{7/8}\le T g^{-\kappa/8}\).
Consequently a union over divisors \(g>G\) of a fixed
polynomial-height integer \(d\) has marked budget
\[
                         \ll_\eta T N^\eta G^{-\kappa/8}. \tag{4}
\]
Here and below \(N\) may replace \(n\) in subpower factors once
the dyadic block below is chosen.

By Minkowski over \(O(\log M_0)\) dyadic intervals, choose
\(B\subset A\) with \(B\subset[X,2X]\), \(N=|B|\), and
\(T_B\gg T/(\log M_0)^8\). Then \(N\ge n^{5/7-o(1)}\) by
\(T_B\le N^7\), and \(T_B\ge N^{5+\delta_1}\) for large \(n\).
The [Hughes--Wooley scalar bound, Theorem 4.1](https://arxiv.org/abs/1911.12262)
on the actual subset of \([1,2X]\) gives
\(T_B\ll_\eta X^{1+\eta}N^4\); hence
\(X\ge N^{1+\delta_1/2}\) with sufficiently small loss.
No extremality is claimed for \(B\). In particular any further
subset \(B_g\subset B\cap g\mathbb Z\) still obeys (3) by the
original maximum over \(A\)'s ambient box.

## 3. Excluding a dense progression, at every modulus

Fix sufficiently small \(\epsilon>0\) depending on
\(\delta_0\). Suppose \(S\) is an actual set of scores of \(B\)
with
\[
 R\le r(t)\le 2R,\quad R\ge N^{2-\epsilon},\quad
 R^2|S|\ge T_B N^{-\epsilon},
\]
and lies in an integer arithmetic progression of length \(L\)
and step \(d>0\), with \(L\le |S|N^\epsilon\).
The progression origin is arbitrary. For any real interval
of length \(Y\), fixing the first three roots leaves at
most \(O(1+Y/X^2)\) choices of the fourth root in \(B\)
because distinct positive cubes in \([X,2X]\) have gaps
\(\gg X^2\). First note that
\[
              R|S|\ge N^{3+\delta_1-2\epsilon},           \tag{5}
\]
since \(R\ll_\eta N^{2+\eta}\) by fixing one pair and factoring
the other binary sum. Apply the interval bound to the enclosing
progression interval, use (5) to discard the constant term, and
use \(L\le |S|N^\epsilon\). It follows that
\[
 d\gg X^2 R|S|/(N^3 L)\gg X^2 N^{-1-2\epsilon},
 \qquad d/X\gg N^{\delta_1/2-2\epsilon}.                 \tag{6}
\]
In particular \(S\) has distinct points and \(d\ll X^3\),
since their nonzero difference is a multiple of \(d\).
This pitch estimate uses both high *actual* representation
mass and a carrier of near-full density.

For any score residue \(\gamma\bmod d\) and each prime
\(p^e\Vert d\), choose the actual truncated depth
\(v=\min(v_p(x),\lceil e/3\rceil)\). If \(\gamma\equiv0\bmod
p^e\), all roots have the prescribed pitch
\(p^{\lceil e/3\rceil}\). Otherwise solutions have \(3v<e\)
and are \(x=p^v u\) with \(u\) a unit satisfying a unit cube
congruence modulo \(p^{e-3v}\). In either case, for this depth
there are at most three classes of pitch at least \(p^{e-2v}\)
(where a nonpositive requested exponent is trivial). For
the unit case the root bound follows from the unit-group
structure modulo prime powers, including at \(p=3\).
Writing \(g=\prod p^v\mid d\), CRT gives
\(O_\eta(N^\eta)\) classes of pitch at least \(d/g^2\).
No uniform bound on the total number of actual high-depth
roots is assumed.

Take \(G=N^{\delta_1/8}\). For \(g\le G\), (6) makes
\(d/g^2\gg X\). Fix the other three actual roots in a
four-root representation whose score lies in \(S\): the
first root must belong to one fixed residue fibre of the
cube map modulo \(d\). Sum over the divisor-many \(g\le G\);
only \(O_\eta(N^\eta)\) such first roots lie in \(B\).
Thus all low-depth first-slot representations contribute
\(O_\eta(N^{3+\eta})=o(R|S|)\) to (5).
Most representations on \(S\) therefore have their first
root divisible by some \(g\mid d,\ g>G\). Pair each with
the at least \(R\) opposing representations of the same
exact score. The marked eight-root collision budget is at
least a constant times \(R^2|S|\), which is
\(\gg T N^{-2\epsilon}\) after dyadic loss.
This is where one needs the explicit representative collision
fraction \(R^2|S|\) relative to \(T_B\), not merely many points
in \(S\). On the other hand (4) gives
\(O_\eta(TN^{\eta-\kappa\delta_1/64})\), a contradiction for
sufficiently small \(\epsilon,\eta\).
This rules out the dense single-progression carrier even for
arbitrary smooth or highly ramified \(d\).

The same proof handles a bounded-rank generalized progression
of polynomial-height steps \(d_i\) and axis lengths \(L_i\)
with \(\prod_i L_i\le |S|N^\epsilon\), provided a dominant
diameter axis has transverse product
\(W=\prod_{j\ne i}L_j\le N^{\delta_1/2}\).
Indeed some dominant axis has
\(|d_i|L_i\gg X^2R|S|/N^3\) by the interval bound and bounded
rank. Its pitch is then at least the lower bound in (6)
times \(W\), up to constants. Fixing the other coordinates
covers \(S\) by at most \(W\) residue classes modulo \(|d_i|\).
The low-depth first-slot count incurs only that factor \(W\),
still negligible by (5), and the high-depth count uses the
same divisor set of this one fixed \(|d_i|\).
No such thin transverse product is forced from doubling alone.

## 4. Why doubling and spread do not supply rank one

For an abstract example, at \(X=N^2\) and fixed \(0<\delta_1<1\)
let \(H=\lfloor N^{(1+\delta_1)/2}\rfloor\),
\(D=\lceil N^{4+\delta_1}/H\rceil\), and
\(S_*= [H]+D[H]\) in the integers.
It has cardinality \(H^2\), constant doubling, and energy
\(E_+(S_*)=E_+([H])^2\asymp |S_*|^3\), because the base \(D\)
prevents carries in a two-term comparison. Its diameter
is \(\asymp N^{4+\delta_1}\), just the archimedean spread in
(6) for \(R\) near \(N^2\) and \(|S|\asymp N^{1+\delta_1}\);
its height is within \(O(X^3)\).
Yet any arithmetic progression of step at least \(X\)
has at most one point in each inner short interval, hence
at most \(H\) points of \(S_*\).
Thus the heavy-slice additive conclusions and its scale
bound do not logically imply a dense long-pitch AP, even
with constant doubling. This is a score-set model, not a
construction of cubic heavy scores. A genuine arithmetic
input beyond those conclusions is still needed for balanced
rank two, higher rank, or non-saturated multiplicity slices.


## 5. Pitch generality and a necessary transverse concentration

The progression exclusion itself does not need nearly maximal
multiplicity \(R\). Its actual lower pitch is
\(d/X\gg X R/(N^{3+\epsilon})\): if \(X R/N^3\ge N^\sigma\)
for a fixed \(\sigma>0\), then with
\(G=N^{\sigma/4}\) and sufficiently small \(\epsilon,\eta\) the
same low-depth/high-depth contradiction works. The only other inputs
are \(R^2|S|\ge T_B N^{-\epsilon}\), \(T_B\ge N^{5+\delta_1}\) and
the near-full progression carrier. In particular, **if the selected
dyadic block is itself critical** \(X\asymp N^2\), then every
representative dyadic slice meets this pitch requirement, since
\(R\ge N^{1+\delta_1-\epsilon}\) follows from total mass \(N^4\).
Neither the penalized maximization nor the dual energy bound forces
that critical block density or a rank-one carrier.

A rank-two carrier has an additional necessary condition on the actual
pair scores. Write it uniquely as \(c+[L]d+[W]e\), assume
\(LW\le |S|N^\epsilon\), and put \(C=\{x^3+y^3:x,y\in B\}\).
Each \(t\in S\) has at least \(M^{-\eta}R\) distinct neighbors
\(z\in C\) with \(t-z\in C\), by the binary sum divisor bound.
Restrict \(t,t'\) to the same fixed \(d\)-coordinate. Cauchy on
the pairs (neighbor \(z\), fixed \(d\)-coordinate) gives
\[
 \sum_{\substack{t,t'\in S\\\text{same }d\text{-coordinate}}}
    |\{z\in C:t-z,t'-z\in C\}|
       \gg M^{-\eta} R^2 |S|^2/(N^2 L).
\]
If \(R\ge N^{2-\epsilon}\) and \(W\) grows by a fixed power,
the diagonal \(t=t'\) is negligible for small losses: it is at
most \(O(R|S|)\) from the upper slice multiplicity, while the
right hand side is \(R|S|\) times at least
\(M^{-\eta} R W/N^{2+\epsilon}\).
For \(t\ne t'\), each common neighbor gives a distinct pair in
\(C-C\) at the difference \(t-t'\). There are at most \(|S|\)
ordered level pairs for each difference. Consequently
\[
  \sum_{0<|j|\le W} r_{C-C}(je)
       \gg M^{-\eta}N^{-\epsilon}(R/N^2)^2\, N^2 W .       \tag{7}
\]
Thus a near-maximal balanced heavy carrier requires nearly maximum
average pair-score overlap along the short transverse progression,
not merely small doubling of \(S\). Partitioning \(C\) by residue
modulo \(|e|\) and index bins of width \(W\), the pairs in (7) lie
in equal or neighboring bins. If the lower in (7) is
\(N^{2-o(1)}W\), the squared occupancies sum to
\(N^{2-o(1)}W\), while each bin has occupancy at most \(W\).
It follows that \(N^{2-o(1)}\) distinct actual pair scores lie
in bins of occupancy \(W N^{-o(1)}\) or more (choose the threshold
a sufficiently small subpower factor of the lower average).

For \(e=1\) and \(W\ll X^2\), this forces high approximate additive
energy on the **single** actual cube values: quantize them as
\(U=\{\lfloor x^3/W\rfloor:x\in B\}\), an injective map at that
scale. The pairs counted in (7) give four actual roots with the
difference of the two \(U\)-pair sums bounded by a fixed constant.
Each fixed shift's count is at most \(E_+(U)\) by Cauchy, so
\(E_+(U)\gg N^{2-o(1)}W\) in the near-maximal branch. We do not
have a contradiction for arbitrary sparse \(B\).

Another exact criterion at each modulus is
\[
 I(S)\le W E_{4,d}(B),\qquad
 E_{4,d}(B)=\frac1{|d|}\sum_{j\bmod |d|}|F(j/d)|^4.
\]
Indeed the carrier occupies at most \(W\) residues mod \(d\).
The number of four-positive-score representations in one residue
is a Fourier coefficient of fourth power on that grid, bounded
by the displayed fourth norm by the triangle inequality.
A sufficiently strong modular fourth bound at this **adaptively
supplied** modulus would exclude balanced rank two. Ordinary
divisor averages over unrelated test moduli do not give that bound.

## 6. A narrow physical root packet excludes the transverse concentration

For a fixed integral cubic \(P\), take \(B\subset[X,X+H]\) in its
one-sign injective tail, \(0\le H\le X\), and \(N=|B|\).
Let the signed two-plus, two-minus score \(t\) be in
\(e[-W,W]\) with nonzero integer \(e\) and \(W\ge1\).
For \(x=X+u\), Taylor and \(|P'(X)|\gg_P X^2\) show that the
integer ordinary defect \(h=\Delta u\) lies in
\[
            |h|\ll_P H^2/X+|e|W/X^2.
\]
At any fixed \((h,t)\ne(0,0)\), the four-root count is
\(O_{P,\eta}(M^\eta N)\): fix one actual root and depress the
remaining three signed variables. Their actual ordinary and cube
sums are prescribed after the fixed affine transformation.
The product of the three pair sums is then prescribed; it is
nonzero unless there is an original opposite-sign repetition,
because all actual depressed roots have the same sign.
A repeated opposite-sign pair at \(t\ne0\) independently costs
only \(M^\eta N\) by a fixed binary difference, and at zero
\(t\) it would force \(h=0\) by injectivity. At \((h,t)=(0,0)\)
the positive pair has the same ordinary and cubic sums as the
negative pair, whence the depressed pair product equals and
the full count is \(O(N^2)\).
The number of all actual near-collisions in these transverse levels
is therefore
\[
    O_{P,\eta}\!\left(M^\eta
      [N^2+(1+W)N(1+H^2/X+|e|W/X^2)]\right).             \tag{8}
\]
In particular whenever \(W\) is power-large,
\(H^2/X+|e|W/X^2\ll N^{1-\rho}\) with fixed \(\rho>0\)
contradicts (7) in the near-maximal branch. At \(X\asymp N^2\)
and \(e=1\), widths \(H\le N^{3/2-\rho}\) can meet this.
There is no assumption that an arbitrary root block of radius \(X\)
can be shortened or covered in this manner while preserving the
needed score slice and its true mass.

## 7. Exact fixed linear two-bin selectors


For use with two distinct root bins \(B_i,B_j\), an exact
linear selector can use unequal slopes. Take nonzero integers
\(a,b\) of polynomial height and exact values \(h,t\) in
\[
 a(x-z)+b(y-w)=h,\qquad
 P(x)-P(z)+P(y)-P(w)=t,\quad
 (x,z)\in B_i^2,\quad(y,w)\in B_j^2 ,
\]
where \(P\) is a fixed cubic. On a monotone dyadic tail
\([X,2X]\), for \(|t|\ll X^2\) with sufficiently small constant
no opposite **chord** can have length zero off \((h,t)=(0,0)\):
then the other nonzero chord score would exceed this size.
In this regime the nonzero exact fibre has
\(O_\eta(M^\eta\min(|B_i|,|B_j|))\) lifts.

To see this, fix an actual anchor \(z\), and put
\(u=x-z,\ v=y-w\ne0\).
The true score equality implies
\(v\mid t-P(z+u)+P(z)\), while \(au\equiv h\bmod v\).
Multiplying through by \(a^3\) gives the fixed divisor condition
\[
                  v\mid a^3[t-P(z+h/a)+P(z)] .
\]
This is an integer of polynomial height. When it is nonzero,
choose \(v\) at divisor cost, then \(u,x\) are fixed, and the
remaining binary cubic difference is genuinely quadratic in
\(w\) at fixed \(v\). If the displayed integer is zero and
\(h\ne0\), the equation in \(z\) is a genuine quadratic,
so at most two actual anchors are exceptional. At each such
anchor choose \(x\) (at most \(|B_i|\) choices), and finish as
before. When \(h=0,t\ne0\) no such exception occurs.
Switch the bins for the symmetric bound. The exact
\((h,t)=(0,0)\) fibre is bounded by
\(O_\eta(M^\eta|B_i||B_j|)\) by fixing the two positive
roots and using the nonzero binary sum divisor bound for
the two negative ones on the fixed one-sign depressed tail.

This does not by itself remove the packet summation loss.
For equal-width bins of width \(H=X/K\), Taylor with two
slopes and a standard Dirichlet rational approximation
typically gives selector range
\(O(1+\sqrt{H(H^2/X+Y/X^2)})\) for score tolerance \(Y\):
with denominator \(\le Q\), the range is bounded by
\(O(Q(H^2/X+Y/X^2)+H/Q)\), then optimize.
One dense score cluster meets only \(O(K)\) bin pairs by
monotonicity, but passing from all near pairs to same-bin-pair
near pairs can lose that factor. Summing the exact
fixed-slope bounds over bins incurs
\(\sum_{i,j}\min(|B_i|,|B_j|)\le K N\).
These losses do not supply a general balanced-rank-two
upper; a stronger constraint across the packet pairs
would still be needed.

## 8. Heavy levels force actual single-chord differences

There is a lower through the genuine set of **single** signed chord
scores \(D=\{x^3-y^3:x,y\in B,\ x\ne y\}\), stronger in arithmetic
content than small doubling alone. In the notation of §1, assume
\(I(S)\ge 2N^3\). Then
\[
       \sum_{v\in D} r_{S-S}(v)
                   \gg_\eta M^{-\eta} I(S)^2/N^4.        \tag{9}
\]
Indeed count the first three positive roots in a representation
of a level \(t\in S\) as an actual ordered triple \(\mathbf u\),
and let \(b_{\mathbf u}\) be the number of fourth roots giving
a level in \(S\). We have \(\sum b_{\mathbf u}=I(S)\)
and \(\sum b_{\mathbf u}(b_{\mathbf u}-1)\ge I(S)^2/(2N^3)\)
by Cauchy (the diagonal is harmless under the hypothesis).
The multiplicity of each triple score is at most
\(M^\eta N\), by one actual root and the two-positive-cube
divisor bound. For a fixed two different fourth roots, that
bound multiplies \(r_{S-S}\) at their exact signed difference.
Finally, an exact nonzero single-chord score has divisor-many
actual endpoint lifts. Combining both losses establishes (9).

In particular if \(R\ge N^{2-\epsilon}\) on a representative
heavy slice satisfying (5), a subpower fraction of all ordered
pairs of heavy levels have their difference in the actual
single-chord set. Such a carrier \(S\subset G\) forces
\[
      |(G-G)\cap D|\gg_\eta M^{-\eta}(R/N^2)^2|S|.
\]
This is a way to compare true chord-support intersection bounds
against a BSG carrier, rather than replacing its score differences
by an ambient interval first. It is not a general contradiction
for thick higher-rank carriers. Unlike (7), restricting this
argument to one balanced transverse fibre incurs \(N^3L\), not
\(N^2L\), in the Cauchy denominator; at \(W<N\) the diagonal
need not be negligible. Thus it would be incorrect to infer that
a positive fraction of the short transverse *individual* differences
must already be single-chord scores.
