# Opposite-edge cuts and true arithmetic denominator tests

17 December 2026 UTC. **Unconditional bounds on specified genuine
bridge sectors, not a proof of S01.** This extends the pairwise
tests in the [private dual ledger](polylog-friable-energy-private-dual-moments.md).
A test on two live roots may now use the actual two roots
of a different edge as coefficients. One specific test uses the
actual denominators modulo a power of the genuine time quotient;
its coefficients need not be units and no external prime
averaging is used. There is also an all-menu off-diagonal
transposition. The total generic nondegenerate contribution
remains open.

We use the genuinely rich-intercept graph at fixed \(C,D,h=CDj\ne0\).
Its vertices are the true starting cofactors from the two shores,
with their true time translates also in the required stocks.
Every edge represents an original positive comparison with a
genuine rich unmarked color \(b\). No extra edges or intermediate
roots are added. The usual near-critical parameters, height
envelope \(\mathcal E\ge T^\beta\), and pruning are as in
[the arithmetic quotient ledger](polylog-friable-energy-arithmetic-quotients.md).
In particular the two time cofactors of every used vertex are
squarefree, positive, and have gcd below \(T^\gamma\) for
\(\gamma=3/20+\varepsilon\). Thus each such cofactor is also of
gcd below \(T^\gamma\) with the literal \(j\).

## 1. The two constrained arcs in a real glued bridge

Let \(A\) be the (symmetric, unweighted) adjacency matrix of
an actual cell or subgraph, \(N\) its order, \(\Delta\) its maximum
degree, \(d\) its average degree, and \(W=\operatorname{tr} A^{14}\).
This is the ordered same-endpoint moment of two seven-walks,
with the second reversed. Suppose that \(\Delta\ll d\) and
\(d\gg T^\zeta N^{1/7}\), as in the
[true bridge ledger](polylog-friable-energy-theta-paths.md#4-a-strict-bound-on-factor-conflicts-in-the-same-endpoint-moment).
We first count all walks, so excluding a fraction here does
not suppose independence of their interiors.

**A three-position cut.** Mark positions \(x,y,z\), whose
successive cyclic distances are \(a,b,c\) with
\(a+b+c=14\), \(b\in\{1,2\}\), and \(a,c\le7\).
After seeing only the genuine reference vertex \(x\), allow
any relation \(F_x(y,z)\) of row and column sums at most \(S\)
with entries in \([0,1]\). Then its walk weight satisfies
\[
 \begin{split}
 B_3
 &=\sum_{x,y,z}(A^a)_{xy}(A^b)_{yz}(A^c)_{zx}F_x(y,z)\\
 &\le S\Delta^{b-1}
           (\operatorname{tr} A^{2a}\operatorname{tr} A^{2c})^{1/2}\\
 &\le S\Delta^{b-1}N^{b/14}W^{1-b/14}.
 \end{split}                                                    \tag{1}
\]
In each fixed-\(x\) slice use Schur on
\(A^b\circ F_x\), with each entry of \(A^b\) at most
\(\Delta^{b-1}\). Cauchy over \(x\) gives the two exact
Frobenius factors. For the last line use Hölder on the
even spectral moments of \(A\). Since \(W\ge d^{14}\),
the fraction is \(O(SN^{b/14}/d)\).

**An opposite-edge cut.** Take the two actual opposite edges
\(xy,zw\) at positions \((0,1),(7,8)\), so the other
two arcs have length six. For each fully observed reference
edge \(xy\) allow an arbitrary, possibly non-symmetric
test \(F_{xy}(z,w)\in[0,1]\), with row and column sums
of \(A\circ F_{xy}\) at most \(S\). Then
\[
 \begin{split}
 B_4
 &=\sum_{x,y,z,w}A_{xy}(A^6)_{yz}A_{zw}(A^6)_{wx}F_{xy}(z,w)\\
 &\le S\sum_{x,y} A_{xy}
                \sqrt{(A^{12})_{xx}(A^{12})_{yy}}
 \le S\Delta\operatorname{tr} A^{12}
 \le S\Delta N^{1/7}W^{6/7}.
 \end{split}                                                    \tag{2}
\]
Indeed the two six-walk vectors at \(y,x\) have exactly the
indicated squared norms and the last Schur application uses
\(\|A\|_{\rm op}\le\Delta\). Thus the relative loss is
\(O(SN^{1/7}/d)\), even when the coefficients of the test
depend arbitrarily on the two real reference roots. No claim
is made if the chosen reference rule sees the other live roots
before specifying their test, except when the whole displayed
relation itself has the stated section bound. This sharp
two-cut estimate only uses the indicated spacings; it is not
the general conflicting-walk lemma for arbitrary edge positions.

**All prescribed bounded-degree polynomial tests on these
four genuine time ratios are paid.** Let \(R(n)=n/(n-h_{\rm cof})\)
with the actual nonzero step on the shore of \(n\). On either
shore this is one-to-one. In the graph each fixed walk position
has a prescribed shore; alternatively split the two starting
shore cases. For a nonzero polynomial \(P(X,Y,Z)\),
a wholly zero section in \(Z\) requires a nonzero coefficient
polynomial in \(X,Y\) to vanish. Do the same with \(Y\). The
two auxiliary two-position tests are paid by the previous
[bridge bound](polylog-friable-energy-private-dual-moments.md#4-a-genuinely-shared-endpoint-moment-on-physical-bridge-roots).
Off those sections each row and column of \(F_x\) has at
most the polynomial degree many points. Now use (1).
For a nonzero polynomial in the four positions of (2), the
two analogous whole-section exceptions are trivariate. Any
three of the positions \((0,1,7,8)\) have arc lengths
\(1,6,7\) cyclically in some order, so (1) pays each one.
The other sections have constant capacity in (2).
Consequently this works even for ratios whose natural
cleared coefficients vary with the two reference roots.
These are prescribed polynomials of bounded degree, not
polynomials picked by looking at all four roots; their
coefficients may depend on the fixed genuine cell.
All the exceptional fractions are power-small.

For another example, at any chosen true time level write
\(\phi(P,Q)=1/P-1/Q\) on the physical edge. After its
reference edge is fixed, ask the live edge's \(\phi\) to
fall within \(T^{\sigma-2}\) of an arbitrary selected center
depending on the reference edge. In either live coordinate
fix the other one and use
\(|1/n-1/n'|=|n-n'|/(nn')\ge |n-n'|/T^2\).
Per section the unfixed physical root is in a real interval
of width \(O(T^\sigma)\), hence its true cofactor is in one
of width \(O(T^\sigma/C)\) or \(O(T^\sigma/D)\).
The smooth short-window cap gives
\(S\ll T^{(\sigma-\min(v_C,v_D))_+/3+o(1)}\).
A menu of short windows costs its real capacity. In particular
a single such test is paid when this exponent is below
\(\zeta\) with fixed slack. This comparison uses the full
physical denominators; it is not a test on two independent
ordinary integer roots.

**A genuinely longer reference cut.** In a \(2\ell\)-walk,
fix an entire contiguous reference subwalk \(\pi\) of length
\(r\), with true endpoints \(x,y\). Let the two remaining
long arcs have lengths \(a,c\le\ell\), and let the tested
live positions be separated by an arc of length \(b\ge1\).
Thus \(a+b+c+r=2\ell\). A test depending arbitrarily
on *all of* \(\pi\), with uniform live row and column
capacity \(S\), satisfies
\[
 B\le S\Delta^{b+r-1}
       (\operatorname{tr} A^{2a}\operatorname{tr} A^{2c})^{1/2}.
                                                               \tag{2a}
\]
The fixed-\(\pi\) Schur step costs \(S\Delta^{b-1}\),
as in (1). Summing the two remaining vector norms over
actual reference walks gives exactly their pairing through
\(A^r\); bound its norm by \(\Delta^r\). Thus in a
nearly regular actual cell the fraction of tested
\(2\ell\)-walks is \(O_\ell(SN^{(b+r)/(2\ell)}/d)\).
For any fixed short reference length and fixed \(b\)
one can use odd fixed \(\ell\ge7\) sufficiently large
that \((b+r)/(2\ell)\le1/7\). Its degree margin is the
same \(d\gg T^\zeta N^{1/7}\). This does not let one
expose the rest of the long closed walk for free:
in particular a reference subwalk comparable to a whole
\(\ell\)-path brings back a large dimensional loss.

## 2. A composite modulus from the real time quotient

The positive receiver can discard all \(0<|j|\le T^\omega\)
for sufficiently small fixed \(\omega>0\). Indeed at fixed
labels this set's full upper is
\[
       T^{\omega+(2-v)(1/3-\epsilon_0)+o(1)}
\]
by applying the uniform actual nonzero gap bound on each
shore for each \(j\). The exponent below the needed lower
\(\beta-2t\), before \(\omega\), is at least
\(b_*-\rho+(2-v)\epsilon_0+o(1)>0\) by the bin inequalities.
Choose a fixed \(\omega\) smaller than the resulting margin.
This is a positive arithmetic debit; no signed deletion is used.

Use two actual cofactor pairs \((p,q)\), \((u,v)\) from
the opposite positions of (2). Either genuine time level can
be specified on each vertex; its gcd and squarefreeness are
unchanged for the purpose here. Write
\(B=pq,\ L=q-p\). The **cleared-numerator** comparison of
\(1/u-1/v\) with \(1/p-1/q\) modulo \(M=|j|^k\) is
\[
       Bv-(B+Lv)u\equiv0\pmod M .                           \tag{3}
\]
No inversion of these potentially nonunit denominators is
being performed. After fixing the other live cofactor \(v\),
let \(g=(B+Lv,M)\). Solubility implies \(g\mid Bv\), so
\[
       g\le(Bv,M)\le(p,M)(q,M)(v,M)
          =(p,|j|)(q,|j|)(v,|j|)
          \le T^{3\gamma}.                                  \tag{4}
\]
The equality uses each individual cofactor's squarefreeness;
no pairwise coprimality of all four roots is needed.
The other direction is identical, with the fixed live root
now \(u\). Thus any nonempty section lies in one actual
residue class modulo at least \(M/T^{3\gamma}\).
If \(M>\max(U,V)T^{3\gamma+\eta}\) for fixed \(\eta>0\),
it contains at most one real cofactor. This also treats a
zero linear coefficient: a soluble section must obey (4).
There is no short-coefficient assumption. The compared ratio
uses precisely its own changing denominator.

A uniform fixed \(k\) sufficiently large is permitted by the
short-\(j\) debit. To retain a genuinely smaller modulus one
can instead choose the least positive integer \(k=k(j)\)
giving the above threshold. It is uniformly bounded and
already fixed at the true \(h\)-cell. In particular \(k=2\)
suffices in the long box
\(2\log_T |j|>1-\min(v_C,v_D)+3\gamma+\eta\)
(for a balanced limiting bin the right side tends to
\(53/40=1.325\) before the slack). This is a bound for
genuinely modular alignment; a congruence is not asserted
to be an equality of rational numbers.

There is also a physical reciprocal version, comparing
\(D/u-C/v\) with \(D/p-C/q\), i.e. first removing the
common native scale \(CD\) from the physical reciprocal
denominators. Now the coefficients in (3) change, but the
literal constant in a fixed-\(v\) section is \(DBv\).
Therefore the allowed gcd in (4) is at most
\(D T^{3\gamma}\), or \(C T^{3\gamma}\) at a fixed \(u\)
section. The one-root conclusion holds as soon as
\(M>T^{1+|v_C-v_D|+3\gamma+\eta}\). In a balanced limiting
box this permits \(M=j^2\) for
\(|j|>T^{29/40+\epsilon'}\) with fixed suitable slack.
Every one of these tests has \(S=1\) in (2). Their
quotient-power modulus is intrinsic to the two true time
layers, not an independent rough prime bank.

For the longer reference cut (2a), let an arbitrary rational
target \(L_\pi/B_\pi\) be determined by the genuine reference
subwalk. If its denominator divides the product of at most
\(r+1\) of its chosen true squarefree cofactors, the same
fixed-live-root constant has gcd with \(M\) at most
\(T^{(r+2)\gamma}\). Thus the cleared comparison with
\(1/u-1/v\) has \(S=1\) when
\(M>\max(U,V)T^{(r+2)\gamma+\eta}\). For example the target
can be an integer-weighted sum of reciprocals of the actual
cofactors on the reference subwalk, with the weights set
after seeing all those cofactors. Coefficients with unrelated
extra denominators would have to be counted separately.
The actual two live roots, not substitutes from a residue bank,
are still necessary in the graph cut.

Finite sets of the above powers, algebraic tests, or real
short-window rules may be required on the selected pairs
of paths. To return to a positive packing, in each almost
regular cell sum these power-small pair failures with the
earlier repeat-vertex/color failures. Weight an endpoint
pair by the square of its true seven-walk count. At least
one pair has a power-small conditional bad fraction.
Sampling any fixed number of walks there gives a genuine
rainbow theta with all these restrictions by the union bound.
For the longer cut use the same regularization and
[Janzer conflict count](https://arxiv.org/pdf/2006.01062#page=5)
at length \(2\ell\): its repeat-vertex and repeat-color fractions
are power-small since \(\ell\ge7\) and \(d\gg T^\zeta N^{1/7}\).
Regularization and greedy deletion in the original cells
then give the same powered cap on the part that has no such
clean theta as in the [previous packing argument](polylog-friable-energy-theta-paths.md#4-a-strict-bound-on-factor-conflicts-in-the-same-endpoint-moment).
This is not an upper for the total number of clean paths.

## 3. A mixed-menu collision ledger

There is a separate finite upper that really does sum
*different* actual menus, not only a fixed CRT box. Let \(Q\)
be any true fixed residue modulus and let
\(X_d=dS(T/d)\). Take the two menus of genuine smooth integers
\(d\asymp T^a,e\asymp T^c\). Let \(M_{d,e}(s,\xi)\) count the
actual pairs in \(X_d\times X_e\) with signed difference \(s\)
and first endpoint in residue \(\xi\bmod Q\). Then
\[
 \begin{split}
 \sum_{d,e,s,\xi}(M_{d,e}(s,\xi))_2
 &=\sum_{\substack{k\ne0\\Q\mid k}}
   \left(\sum_{d\mid k}r_{S(T/d)}(k/d)\right)
   \left(\sum_{e\mid k}r_{S(T/e)}(k/e)\right)\\
 &\ll \mathcal E T^{-(a+c)(\beta-1/3)/2+o(1)}.
 \end{split}                                                   \tag{5}
\]
The left includes all ordered menus, not just those with
\(d=e\); excluding equal labels gives the same upper.
For two distinct pairs in the same cell, the displacement
\(k\) from their first endpoints is the same as from their
second endpoints, is nonzero, and is divisible by
\(Q,d,e\). This is reversible. Apply Cauchy on this
true displacement ledger, using only divisor-many choices
on each nonzero \(k\) and then the actual height envelope
summed over its smooth one-factor menu. In particular
the bound permits all true cross-label **repeated** cells,
and can retain the native residue throughout before dropping it
in the upper. If a counted cell has at least two candidates,
its whole linear mass is bounded by its falling factorial.

This still does not pay a cell occupied by many different
menus with exactly one candidate in each. Setting up its
opposite-end comparison in the original receiver requires a
coherent overlap bound on those singleton cells, not another
marginal collision estimate. Neither (5) nor the previous
dual spread produces such a bound by itself.

## 4. What the common endpoints force, and what they do not

There is a precise formal check on trying to force (3) or
another low-degree test from the theta identities alone.
Fix the actual labels, time shift and the two common endpoints.
Treat each interior physical starting root as an independent
variable, with its time partner defined by subtraction of
\(h\). Each edge color is then its physical edge difference.
For each edge choose a new independent background first root
and define its second by subtraction of that color. The
parameter space has \(6s+7s\) free coordinates for an
actual \(\Theta_{7,s}\) shape. Its starting time ratios are
a birational change in the \(6s\) interior coordinates:
the inverse is \(n=hR/(R-1)\) in physical units. After these
are recovered the background ratios have inverses
\(w=bR/(R-1)\) in their separate coordinates. This holds
off the ordinary nonzero-denominator loci. In particular the
interior and witness ratios in these coordinates have no new
identical polynomial relation beyond the input incidence
equalities when written with their own true coefficients.
Any consistent prescribed fixed CRT residue classes give a
full-rank affine sublattice of this formal parameter space.
Such a lattice is Zariski dense, as one sees by induction
on the number of free coordinates. This statement concerns
only the incidence and fixed congruence constraints; it does
not claim Zariski density of the actual finite, smooth,
height-restricted configurations.

Thus the full closure identity, with its own actual
denominator weights, is not one of the forbidden shortcuts.
Nor is a short-window avoidance in independently drawn
background witnesses enough: even after seeing the first
witness, a second rich row can avoid \(T^\eta\) prescribed
windows of width \(T^\sigma\) if
\(\eta+\sigma/3<b_*\) with fixed slack, simply by the
true smooth short-interval capacity divided by the real row
richness. It leaves all the ordinary long-window, low-overlap
mass. A bound using actual smoothness and the energy weights
to control that mass is still required.

[Exact finite replay](../experiments/polylog_friable_opposite_bridge.mjs)
tests the two cuts, zero sections, the shifted-residue
cross-menu transpose, and nonunit genuine-modulus sections.
It includes strictly modular coincidences with nonzero real
numerator. It is not a finite test of S01.
