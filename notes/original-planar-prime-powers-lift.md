# Lifting a moving direction by polynomial kernels and a no-section test

This completes the proof of the [planar prime-power theorem](original-planar-prime-powers.md).
Use its notation and its contradiction assumptions
\(b\le2h,\ |A|/|A/V|\le P^{h+o(1)}\) for every rational line,
\(\delta=b-H_h>0,\ \gamma=c_{h+1}>0\).
A typical \(p\asymp P\) has
\[
 |K_h(t)|=P^{\delta+o(1)},\quad
 |K_h(t)\bmod p|=P^{\gamma+o(1)},\quad
 \text{at most } P^{\delta-\gamma+o(1)}
                      \text{ points per residue}                     \tag{9}
\]
for each fixed \(t\). The starting observation was that these
kernels lie in subpower many parallel lines modulo \(p\). A rich
direction need not be the same at different primes.

## 1. Two elementary stabilizer facts

Let \(T\) be a finite subset of an abelian group with
\(|T|=p^{1+o(1)},\ |k(T-T)|\le p^{1+o(1)}\) for every fixed \(k\).
An endomorphism \(B\) is called stable here if
\(|T+BT|\le p^{1+o(1)}\). Throughout this argument subpower
statements on families are uniform. The following operations preserve
stability through any bounded number of steps:

* addition, subtraction and composition;
* inversion of an automorphism.

Indeed by maximal packing \(BT\subset E+(T-T)\) for some
\(|E|\le p^{o(1)}\). Use these coverings for addition and
subtraction; for composition apply one map to the other's covering
and cover its images of \(T\) again. Inversion follows by applying
the inverse to \(T+BT\). Also an automorphism with
\(|T\cap BT|\ge p^{1-o(1)}\) is stable, by the Ruzsa triangle
inequality with that intersection in the middle.

If the first coordinate is in \(\mathbb F_p\) and hits
\(p^{1-o(1)}\) values, a stable map with purely vertical image on
\(T\) has \(|BT|=p^{o(1)}\): add one representative per horizontal
coordinate. Suppose a family of stable maps acts on the first
coordinate by at least \(p^\kappa\) different multipliers,
\(\kappa>0\) fixed, and maps with nonzero multiplier are invertible.
If the family of allowed maps is closed under the above operations,
**every** field multiplier can be attained at bounded depth.
Indeed for a starting set \(U\) of multipliers, either
\((U-U)/(U-U)=\mathbb F_p\) (nonzero denominators), or choose
\(z\) in one plus this ratio set but not in the ratio set. Then
\(|U+zU|=|U|^2\). Iterate a bounded number of times, using the
identity map too. In comparing representatives we include the
extra bounded depth needed to test their sums, products and
differences; no claim of uniformity under an unbounded number
of operations is necessary.

We use these facts in two forms.

**Modular form.** On \(\mathbb F_p\times\mathbb Z/p^r\mathbb Z\),
\(r\ge1\), consider
\[
 B(u,v):(a,b')\longmapsto
    (\bar u a,\ u b'+p^{r-1}v a),
 \qquad u\in\mathbb Z/p^r\mathbb Z,\quad v\in\mathbb F_p.
\]
Bars denote reduction modulo \(p\). These maps have componentwise
addition and product
\((u u',\,\bar u v'+\bar u'v)\). Under the large-family and
horizontal hypotheses just stated, **all the original stable
maps have \(v=0\)**.

To see this, take bounded-depth representatives for every field
element and include the original family. For any two of the maps
(including sums and products for comparison with representatives)
with equal first multiplier, their difference \(B(pc,v)\) satisfies
\[
            |\{pc b'+p^{r-1}v a:(a,b')\in T\}|\le p^{o(1)}.           \tag{10}
\]
When \(r=1\), this immediately gives \(v=0\) for every difference.
For \(r\ge2\), if no such \(c\) is a unit, \(u\bmod p^2\) is
well-defined by the first multiplier and additive on \(\mathbb F_p\).
This is an impossible additive section of reduction: every element
in the image must be killed by \(p\). Otherwise fix a difference
with \(\bar c\ne0\) and compare to any other \(B(pc',v')\).
Multiplying the two small image sets in (10) by \(c'\) and \(c\)
respectively and subtracting shows
\(\bar c' v-\bar c v'=0\), since the first coordinate takes
\(p^{1-o(1)}\) values. No stability of multiplication by the
possibly large integer \(c\) has been assumed. If \(v\ne0\),
then on each individual map with parameters \((u_0,v_0)\)
the **corrected** value
\(u_0-p(\bar c/v)v_0\bmod p^2\) would give the same impossible
additive section. Hence all equal-low differences have zero
second parameter. Thus \(v_0\) is an additive function of
\(\bar u_0\), obeying the product rule by multiplication of
maps. It vanishes at 1 and therefore everywhere in the prime
field. This proves the modular form.

**Rational form.** On \(\mathbb F_p\times\mathbb Q\) use
\((a,b')\mapsto(\bar u a,u b')\) for \(p\)-integral rationals \(u\).
Under the same hypotheses, the vertical projection of \(T\)
has size \(p^{o(1)}\). Otherwise (on a subsequence with a power
of values) any two equal-low representatives must have the same
\(u\), since the difference is vertical and a nonzero rational
acts injectively on \(\mathbb Q\). This would give an impossible
additive section into \(\mathbb Q\).

## 2. Extended stencils at no exponent cost

For an integer \(r\ge1\) let the direction assertion mean that
for almost all primes \(p\) there is a free rank-one summand
\(L_p\subset(\mathbb Z/p^r\mathbb Z)^2\) such that each \(K_h(t)\)
meets only \(P^{o(1)}\) cosets of \(L_p\). Equivalently it suffices
that \(K_h(2)\) have \(P^{\delta-o(1)}\) points reducing into a
single such summand: add this rich portion to one representative
per coset in \(K_h(t)\) and use (9) at \(t+2\). Conversely subtract
one point in a largest coset on \(K_h(1)\).
Precision one was proved in
[§4 of part I](original-planar-prime-powers.md#4-first-precision-only-one-direction-can-carry-the-next-letter).

Suppose the assertion holds at \(r\). For the induction, suppose
there is a positive-relative-density set of primes failing the
rich-portion conclusion at \(r+1\) by a fixed power. Intersect
with the typical estimates at precision \(r\), keeping the
positive relative density. Choose the progressions of §2 of
part I **inside this set**. Write
\[
                   p_s=p+ws,\qquad 0\le s\le J ,
\]
where \(D\) is a large fixed integer as in §3 of part I and
\(J>2D+2C+R+10\) is fixed. We get one starting \(p\) and
\(P^{1-o(1)}\) distinct positive steps \(w\), all smaller than
\(p\). The directions \(L_{p_s}\) are fixed once per prime.

For each such step take the large polynomial fibre (4) of part I
at \(j=h\), using only the first \(D+R\) positive nodes.
Differences from a common base already satisfy (5), so at **all**
extra fixed nodes \(s\) their values divided by \(p_s^h\) are
in \(K_h(t)\) for the corresponding prime \(p_s\), with
\(t\) bounded in terms of \(D,J\). Thus we can simultaneously
restrict these quotient values at every positive node to
one coset of \(L_{p_s}\) per node at total cost \(P^{o(1)}\)
for fixed \(D,J\). Take the large branching prefix as in §3
of part I. In subtracting and dividing by \(Z^i\) the quotient
still reduces into \(L_{p_s}\) at every positive \(s\), since
\(s\) is a unit modulo \(p_s\). At zero, restrict the now
distinct leading \(z\)'s to one coset of \(L_p\) and subtract a
new common base. All coefficient differences are still differences
of original coefficients. We obtain a family of \(P^{\delta-o(1)}\)
polynomials at the step, with distinct \(z\)'s, such that
\[
      V(Z)=(p+wZ)^h Q(Z),\qquad V_i=[Z^i]V\in A-A,\quad
      Q(s)\bmod p_s^r\in L_{p_s}\quad(0\le s\le J).                  \tag{11}
\]
The leading vectors lie in \(K_h(1)\), and those reducing to
zero modulo \(p\) may be discarded by (9).

Here and below take \(D\to\infty\) on a sufficiently slow diagonal.
Explicitly for each fixed \(D\) the exponent loss in the prefix
count is at most \(RH_h/D+o_D(1)\); the extra number and orders
of coset tests are fixed, so the extra exponent loss tends to
zero. The prime-count guarantee is \(P^{2-o_D(1)}\), and all
height and lcm constants can be absorbed at that fixed \(D\).
One may choose each next threshold of \(P\) after fixing these
finitely many requirements. Thus the displayed subpower losses
are simultaneous, with no assertion for arbitrary growing folds.

For any two members of this family,
\[
                  (p+wZ)^r\mid\det(Q(Z),Q'(Z))                       \tag{12}
\]
in \(\mathbb Z[Z]\); here the prime on \(Q'\) denotes a **second**
polynomial. In fact the determinant has degree below \(2D\),
height \(O_{D,h,C}(P^{2C})\) before any change of coordinates,
and is divisible at each positive node by \(p_s^r\).
Use the lcm argument of part I with all \(J\) nodes, successively
removing the primitive linear factor. The extra nodes in (11)
are essential: the initial number \(D+R\) alone would not
cover the determinant degree.

## 3. Lift one further digit

At \(p\) exchange axes if necessary and apply the integral shear
subtracting a lift of the line slope times the first coordinate
from the second, so \(L_p\) becomes horizontal. The same shear
is used at every step from this \(p\); (12) is unchanged up to
sign. Use transformed coordinates here. Write
\[
     z=(x,p^r d_z),\quad \bar x\ne0,\qquad
     \tau=V_1/p^{h-1}=hw z+p Q_1 .
\]
The vertical coordinate of \(\tau\) is divisible by \(p\).
Define the **whole** set
\[
 T=\{(\bar u,\ v/p\bmod p^r):(u,v)\in K_{h-1}(1),\quad p\mid v\}
                     \subset\mathbb F_p\times\mathbb Z/p^r\mathbb Z .
\]
Every fixed fold has subpower vertical fibres: a difference of
two corresponding physical points with equal first residue lies
in \(pK_h(t)\) at an enlarged order, and after division its second
coordinate has only subpower many residues modulo \(p^r\) by
the direction assertion. In particular all fixed folds have
size at most \(p^{1+o(1)}\). No choice of one lift per residue is
necessary.

For two polynomials in (11) set \(b_z=\tau_y/p\bmod p^r\) and
similarly \(b_{z'}\). Taking the constant and linear coefficients
of (12) gives
\[
     x b_{z'}-x' b_z
       \equiv(r+h)w p^{r-1}(x d_{z'}-x' d_z)\pmod{p^r}.              \tag{13}
\]
Indeed the coefficient of degree one in a multiple of
\((p+wZ)^r\) equals \(rw/p\) times its constant term modulo
\(p^r\). The terms involving the first-coordinate derivatives
of \(Q,Q'\) vanish modulo \(p^r\) in these sheared coordinates,
and the \(hwz\) part contributes \(h\).

We detail the common-step averaging. Each of \(P^{1-o(1)}\)
steps has \(P^{\delta-o(1)}\) leading vectors out of the same
\(K_h(1)\) of size \(P^{\delta+o(1)}\). Counting ordered pairs
within steps gives at least \(P^{1+2\delta-o(1)}\) triples
\((w,z,z')\). Thus some \(z\) has \(P^{\delta-o(1)}\)
partners \(z'\) each sharing \(P^{1-o(1)}\) steps, by averaging
and discarding a lower degree class. More explicitly if the losses
are bounded by \(P^\epsilon\) throughout, one can use a step
threshold \(P^{1-O(\epsilon)}\) with a sufficiently large constant.
By (9) the ratios \(\bar x'/\bar x\) then take at least
\(P^{\gamma-o(1)}\) values, since the vertical residue of \(z'\)
is zero. The first coordinates \(hw\bar x\) of \(T\) already
give \(p^{1-o(1)}\) values as the steps vary.

For each such partner set \(u=x'/x\bmod p^r\) and
\[
             v=\frac{r+h}{h\bar x}
                          (\bar d_{z'}-\bar u\,\bar d_z)\in\mathbb F_p .
\]
By (13), \(B(u,v)\) sends the observed point
\((hw\bar x,b_z)\) to \((hw\bar x',b_{z'})\) for every common
step. These are \(p^{1-o(1)}\) different points, even if the
higher coefficients of the two polynomials depend on the step.
The modular stabilizer fact gives \(v=0\) for all these partners.
For large \(p\) the fixed \(r+h\) is invertible. Hence
\[
                    \bar d_{z'}/\bar x'=\bar d_z/\bar x .
\]
We have \(P^{\delta-o(1)}\) actual vectors on a single lifted
line modulo \(p^{r+1}\), contradicting the fixed-power failure.
This proves the asserted density-one induction. The choice
of the prime \(p\) was made **after** assuming a positive density
of failures, so obtaining one successful anchor suffices.

## 4. Reach an actual rational line and charge all lower digits

Choose fixed \(r>2C+4\). In the original coordinates the determinant
of any two kernel points in the rich line modulo \(p^r\) has
absolute value \(O_t(P^{2C})\), hence is zero. There is an
actual rational line \(L_p^*\) with \(P^{\delta-o(1)}\)
points of \(K_h(2)\) on it; it has a representative nonzero
modulo \(p\) by (9). As before every fixed \(K_h(t)\) meets
only \(P^{o(1)}\) **actual** cosets, by adding the rich portion.
Repeat the extended stencil construction in §2 with these actual
parallel lines on a typical prime set. At every positive node
the quotients of the differences now lie on actual lines;
division by \(s^i\) preserves this. At zero likewise select a
common actual coset and subtract. This time
\[
                  \det(Q(Z),Q'(Z))=0\quad\text{identically}         \tag{14}
\]
by the degree and the \(J\) zero values. At the starting prime,
choose integral coordinates sending \(L_p^*\) to the horizontal
axis, invertibly modulo \(p\), e.g. use a primitive integral
direction completed to a unimodular basis. Now \(z=(x,0)\)
with \(\bar x\ne0\).

We prove, successively for \(1\le j\le h\), that the transverse
coefficients \(Q_{j,y}\) of all the selected polynomials vanish,
and that for **every** fixed \(t\) the set
\[
      T_j(t)=\{(\bar u,v):(u,v)\in K_{h-j}(t),\quad p^j\mid v\}
                                      \subset\mathbb F_p\times\mathbb Q
\]
has only \(P^{o(1)}\) transverse values. The latter statement at
\(j=0\) is the actual coset bound. Given it at \(j-1\), each
vertical fibre of \(T_j(t)\) and of any fixed fold has size \(P^{o(1)}\):
a physical difference with the same first residue lies in
\(pK_{h-j+1}(2t)\), and dividing by \(p\) leaves the transverse
coordinate divisible by \(p^{j-1}\). Enlarge the order for folds.
By the previous vanishing and by (11),
\[
   V_j/p^{h-j}\in K_{h-j}(1),\qquad
     a_j=\binom hj w^j\bar x \pmod p,\qquad
     b_j=p^j Q_{j,y}                                                   \tag{15}
\]
are the first residue and actual second coordinate of that point.
By the degree-\(j\) coefficient of (14), \(b_j=C_w x\) for a
rational number common to this step (and this \(j\)).

The same pair and step argument as in §3 gives rational maps
\((a,b')\mapsto(\bar u a,u b')\) with \(u=x'/x\), having
\(P^{\gamma-o(1)}\) distinct first multipliers. Each sends
\(p^{1-o(1)}\) points of \(T_j(t)\) back into it for every fixed
\(t\ge1\), since \(w\mapsto w^j\) has at most \(j\) preimages
modulo \(p\). Thus each \(T_j(t)\) satisfies the rational
stabilizer fact. Its transverse projection has subpower size,
as claimed. At each step there are \(P^{\delta-o(1)}\)
distinct \(z=(x,0)\), so \(C_w=0\) and the coefficient vanishes.
This induction uses the full \(T_j(t)\), not just the leading
vectors in the chosen interpolations.

Finally choose a single \(z\) shared by \(P^{1-o(1)}\) steps.
For each \(j=1,\ldots,h\), (15) supplies \(p^{1-o(1)}\) points
on the **same rational line** in \(K_{h-j}(1)\) with distinct
first residues. Multiply these representative sets by \(p^{h-j}\)
respectively, and independently add one point from the rich
line portion of \(p^h K_h(2)\). The resulting sums lie in
\(D_{h+2}\) on that line and are distinct by reading successive
digits from the lowest one up. There are at least
\(P^{h+\delta-o(1)}\) of them. Yet the kernel bound of §1 of
part I with (2) gives at most \(P^{h+o(1)}\) points in that
intersection. This is the contradiction.

Consequently \(H_h=b\) in the reduced case. The maximum principle
and the reductions of [part I](original-planar-prime-powers.md)
prove (1). The proof is planar; a higher-dimensional moving
plane need not be a line, and the scalar-multiplier step above
has not been asserted for it.


## 5. A uniform fixed-loss version for primes

There is a useful distinction between a fixed exceptional
**fraction** and a fixed exponent loss. For each fixed \(C,h\)
and \(\epsilon>0\) there is \(\kappa>0\) such that the lower
bound \(P^{-\epsilon}B_A(p^h)\) holds for all but \(o(P/\log P)\)
primes even under \(|A+A|\le P^\kappa |A|\), uniformly in \(A\).
This is a prime assertion. We give details so that a fixed word
order can be used in the application.

Suppose otherwise. For each integer \(i\) there is a positive
fraction \(c_i\) of bad primes for arbitrarily large \(P\) at
tolerance \(1/i\). These fractions **may tend to zero**. Select
one such example per \(i\) with \(P=P_i\) sufficiently large.
We will only require the following property of the bad list:
every subset still of size at least
\(c_i\exp(-i)P_i/\log P_i\) contains at least \(P_i^{2-1/i}\)
increasing progressions at each length from \(3\) to \(i\).
This can be imposed at the time of selection, by the progression
input of part I for finitely many lengths at the fixed positive
density for this \(i\). Ensure also \(c_i\exp(-i)\ge P_i^{-1/i}\).
Thus this list and any fixed positive fraction of it have the
same progression supply used above.

**Replace the maximum principle by working only on this list.**
Bin the exponents \(\log_P|A\bmod p^j|\), for the fixed finite
number of precisions used in part I, at mesh \(1/i\), retaining
a largest common bin. This costs a factor polynomial in \(i\),
so every positive fraction of the retained list still has the
required supply. Pass to a subsequence for limits \(H_j\) on
the bin. Formula (3) of part I holds there by its same proof.
The entire stencil proof (4)–(6) works for steps with all its
nodes in the bin: the upper bound \(P^{H_j+o(1)}\) is needed
**only at those nodes**. For every fixed length, all but a
vanishing relative fraction of starting primes in the bin have
\(P^{1-o(1)}\) such steps. Otherwise apply the progression supply
inside a positive fraction of starting primes having fewer than
\(P^{1-\eta}\) steps for some fixed \(\eta>0\); the progression
count is then at most \(O(P^{2-\eta})\), a contradiction. This
also works for slowly growing lengths by diagonalization.

Consequently (7) of part I holds at almost every prime in the
bin: in its proof \(P^{1-o(1)}\) available steps suffice instead
of all steps. Parts II §§2–4 use only the stated progression
supply in positive relative fractions of the bin, and therefore
give the identical contradiction under (2) of part I.

For completeness the reductions to (2) are valid on this list
as well. Thinning to volume exponent \(2h\) uses a separate prime
before binning, and preserves every bad lower bound since the
target profile had exponent \(2h\). In the rich-line case bin
the two scalar alphabets in part I together at all required
precisions, using again only polynomially many bins in \(i\).
For a scalar alphabet of volume exponent \(b'\), the same
kernel and stencil formulas show that \(c_{j+1}>0\) implies
\(c_j=1\): there are \(P^{c_{j+1}-o(1)}\) nonzero leading
residues per available step, some such residue works at
\(P^{1-o(1)}\) steps, and their distinct multiples occur one
precision earlier. Since the final \(H_j=b'\), necessarily
\(H_h=\min(h,b')\). This gives both scalar conclusions in the
same bin and rules out the rich-line failure. All doubling
losses in this contradiction are subpower since \(i\to\infty\).
This proves the stated uniform prime version without requiring
a quantitative exceptional count or dense subsets of primes
of arbitrary power-small density.
