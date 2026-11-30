# A common true quadratic mark for the two independent open axes

Use pure cubes and the actual retained both-open blocks with common score \(d\ne0\) and true labels \(p,q,s\), as in the [both-open inverse](forced-both-open-supercritical-crossed-product.md). This gives a strict simultaneous quadratic character condition on one exact scalar depending only on the ordinary defect and \(d\), and a paired counting cut if a small menu of its classes is supplied. The class menu is not asserted to be forced by the local conditions.

Use \(u=x-x'\), \(v=y'-y\), \(S=x+x'\), \(W=y'+y\), with \(q\mid u,\ s\mid v\), and put \(H=u+v\). Then
\[
 4d=u^3+v^3+3uS^2+3vW^2,\qquad
 J=\frac{4d-H^3}{3}=uS^2+vW^2-uvH,\qquad N=HJ .
\]
The displayed identity shows \(J,N\) are integers. In fact if \(Q=uS+vW\) is the signed square defect, then the exact stronger relation
\[
                 N-Q^2=uv\bigl((S-W)^2-H^2\bigr)
\]
holds over the integers, and in particular \(N\equiv Q^2\bmod |uv|\) on genuine nonzero crossed gaps. This is the same product-of-actual-gaps identity underlying the resultant; it is not an assertion that \(N\) is globally square. A [Lean ring identity](../GoldbachResearch/CrossedNormResultantAlgebra.lean) and [finite checks](../experiments/both_open_whole_defect_checks.py) record this algebra. Both-open implies \(q\nmid v,\ s\nmid u\), hence \(H\) is a unit at both primes. Reduction gives
\[
                     N\equiv H^2W^2\pmod q,\qquad
                     N\equiv H^2S^2\pmod s .
\]
Moreover \(q\nmid W\): otherwise the two actual bottom endpoints would have equal squares modulo \(q\) as negatives of each other, and equal squares modulo \(s\) by the true bottom contact, contradicting squared-\(qs\)-cell injectivity. Similarly \(s\nmid S\). Thus \(N\ne0\) and it is a **nonzero quadratic residue at both marked primes**. This uses the actual distinct squared-cell deletion, not just coprimality of \(q,s\) with the score. The class of \(N\) depends only on the exact \(d,H\), not on how the own \(p\)-chords were split into their two lengths.

## 1. A given class at an exact level determines divisor-many ordinary defects

Represent a supplied rational square class of integral \(N\ne0\) by its signed squarefree integer \(e\). Then \(N=e z^2\) for some integer \(z\ne0\). Put \(U=4d-H^3\ne0\), so \(HU=3e z^2\) and
\[
                         \gcd(H,U)=\gcd(H,4d)
\]
in absolute values. Write \(H=a r^2,\ U=b t^2\) with signed squarefree \(a,b\) and positive integers \(r,t\). Any prime dividing \(a\) or \(b\) divides \(6de\): outside this set an odd valuation in either factor would be paired with an even (indeed zero) valuation in the other, contrary to \(HU=3e z^2\). Therefore there are only divisor-many choices for \(a,b\), including all signs. Actual marked \(d,H,N\) have polynomial height, as do the realized \(e,a,b,r,t\). For each choice solve
\[
                            a^3(r^3)^2+b t^2=4d .
\]
The right side is nonzero, so the uniform [inhomogeneous binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) gives \(O_\eta(M^\eta)\) actual integer solutions \((r^3,t)\) in their polynomial-height boxes, valid also for indefinite or split forms. Thus there are \(O_\eta(M^\eta)\) possible \(H\)'s for each exact \(d\) and supplied \(e\). An out-of-range supplied class with no realized \(N\) costs nothing. This step is pure cube; for a general depressed cubic the same local character identity adjusts \(4d\) by \(4kH\) but the binary norm reduction would acquire a new \(r^2\) term.

## 2. Paired means and an adaptive class menu

Use the [paired \(p\)-only square](paired-both-open-four-exclusive-primes.md), so the crossed labels are **summed** before squaring. Let \(B_p(d,H)\) be its true marked block profile before the sum over the actual \(H\), \(K_p(d)=\sum_H B_p(d,H)\). A true nonzero block has only divisor-many eligible labels (from its ordinary gaps), so, counting orientation multiplicities as well,
\[
 \sum_{p,d} K_p(d)^2\ll_\eta M^\eta T,\qquad
 E_{\mathrm{joint}}:=\sum_{p,d,H} B_p(d,H)^2
       \ll_\eta M^\eta\sum_{d,H}r_4(d,H)^2 .
\]
Here \(r_4(d,H)\) is the unrestricted four-root joint profile of \(A\); for the first estimate also use \(p\mid d\), and for the second the number of \(p\)'s at \(d\ne0\) is still divisor-many. The unlabelled joint planar count is \(O_\eta(M^\eta n^5)\) by exposing four positive actual roots and one negative actual root: the remaining positive triple has known ordinary sum and cube sum, hence a nonzero product of its three positive pair sums, yielding divisor-many choices. Alternatively [Lai–Wu's bivariate cubic restriction input](https://arxiv.org/abs/2611.32210) bounds it by \(O_\eta(M^{1/2-1/47500+\eta}n^4)\), stronger at \(n\asymp\sqrt M\).

For pairs at the same exact \(p,d\) with equal true class \(e\) of \(N\), apply Cauchy over the divisor-size number of \(H\)'s in each \((d,e)\) fibre. This gives upper \(O_\eta(M^\eta E_{\mathrm{joint}})\) for their full contribution, including any extra true record exclusions. In particular this is \(o(T/P^2)\) for \(T\ge n^{5+\delta}\) and \(P=n^a\) sufficiently small compared with \(\delta\), at every polynomial density.

More generally, suppose after exposing any first actual labelled block one is supplied a list of at most \(J\) classes allowed for the second true block. Neither symmetry nor common list across first blocks is needed. At fixed \(p,d\), the second choices are no more than \(M^\eta J\max_H B_p(d,H)\). Sum over first blocks and use Cauchy in \(p,d\), with \(\max_H B_p(d,H)^2\le\sum_H B_p(d,H)^2\). This gives
\[
                   O_\eta\!\left(M^\eta J\sqrt{T E_{\mathrm{joint}}}\right)
\]
for the marked paired contribution. At \(n\asymp\sqrt M\) it is below \(T/P^2\) for
\(J\le n^{\,\delta/2+1/47500-2a-\xi}\) with fixed positive margin \(\xi\); at any polynomial density use the same inequality with the \(1/47500\) omitted. These are paired estimates, not an inference that both-open square classes belong to such a list. A character condition at two primes can hold for many independent square classes; using that sign information on one common actual integer input across all colours remains open.

## 3. Exact defect fibres after summing the crossed labels

**Sharper absolute version.** At fixed \((d,H)\) there are
\(O_\eta(M^\eta n)\) genuine four-distinct blocks **without**
supplying any crossed label. Expose one actual signed root
\(x\). The remaining signed triple \(a,b,c\) has exact
ordinary sum \(H-x\) and cube sum \(d-x^3\), hence its
pair-sum product is prescribed by
\[
     3(a+b)(a+c)(b+c)=(H-x)^3-(d-x^3).
\]
All three factors are nonzero by distinct absolute roots.
Choose their three ordered signed integral factors by the
divisor bound; they determine \(a,b,c\) by a nonsingular
linear transformation. Each completed block allows only
divisor-many true prime labels. The same proof applies to
a depressed cubic \(z^3+kz\), replacing \(d\) throughout
by \(d-kH\). In the argument below this sharpens the
absolute \(n+n^2/\max(Q,S)\) bound, while keeping the
stronger fully locked cap. In the notation below the
same improvement follows from the exact \(v\mid G_{d,H}(x)\),
not just \(s\mid G_{d,H}(x)\), since the identity is
valid modulo the whole true crossed length \(v\).

This supplies a small additional upper, independently of the class-menu hypothesis. Use the ordinary light \(q\)- and \(s\)-row deletions defined on the original input \(A\), before intersecting them to form \(Z_{p,q,s}\). Thus the actual union of all retained \(s\)-rows at fixed \(s\), even with \(p,q\) varying, still has cap \(B_s\ll M^\eta n/S\) per row (and symmetrically for \(q\)). This is the deletion convention in the inverse and matters for the following adaptive enumeration.

At a fixed exact \(d,H\), use the first actual top endpoint \(x\) and define
\[
    G_{d,H}(x)=4d-H^3-3H(2x-H)^2.
\]
The actual \(s\)-contact implies \(u\equiv H\bmod s\) and \(S\equiv2x-H\bmod s\). The opening quadratic identity therefore gives \(s\mid G_{d,H}(x)\). If this is a nonzero integer, it supplies only divisor-many actual \(s\)-labels. At each such label the true \(x'\) lies in the one light row \(x-H\bmod s\), leaving at most \(B_s\) choices even while \(q\) varies. The resulting nonzero actual gap \(u=x-x'\) supplies \(q\) by divisors. Also \(v=H-u\ne0\) is known, and the exact remaining score \(y'^3-y^3=d-(x^3-x'^3)\) gives at most two \(y\)'s at that known \(v\) by the cubic difference quadratic. Any eligible \(p\)'s are divisor-many genuine marks.

There are at most two exceptional \(x\)'s with \(G_{d,H}(x)=0\), since \(H\ne0\). For those just pick the other actual top endpoint in at most \(n\) ways; the same exact completion, then the genuine nonzero gap divisors, give the actual labelled points. Sum over \(x\) in the other case and repeat the proof at the bottom with \(G'_{d,H}(y)=4d-H^3-3H(2y+H)^2\). This proves across all crossed labels, even summing \(p\) as well,
\[
        \#\{\text{actual marked blocks at fixed }d,H\}
                  \ll_\eta M^\eta\bigl(n+n^2/\max(Q,S)\bigr).
\]
With \((p,q,s)\) fixed there is an additional pointwise gain: the same quadratic congruence puts \(x\) into at most two actual \(s\)-rows. Its mate \(x'\) now has class \(x\bmod q\) and \(x-H\bmod s\), thus at most one actual choice by retained score \(qs\)-injectivity (ordinary class equality would imply score equality modulo \(qs\)). The same completion as before gives at most \(O(M^\eta\min(B_q,B_s))\) blocks per fixed \((p,q,s,d,H)\). These are conditional on the exact ordinary defect; they do not establish sufficient joint dispersion of \(H\) across the high exact level family.

## 4. An exact signed Fourier symbol and its current loss

Let \(\chi_q\) be the quadratic character (zero at zero), \(q>6\), and use the normalized finite Fourier transform in both exact labels \(d,H\) reduced modulo \(q\). The symbol
\(\Psi_q(d,H)=\chi_q(H(4d-H^3)/3)\) has
\[
          \widehat{\Psi_q}(0,b)=0,\qquad
          \sup_{a,b}|\widehat{\Psi_q}(a,b)|\ll q^{-1}.
\]
Indeed put \(t=4d-H^3\). The inner sum in \(t\) is zero when \(a=0\); otherwise it is the quadratic Gauss sum with frequency \(-a/4\), of size \(\sqrt q\). The residual \(\sum_H\chi_q(H)e_q(-aH^3/4-bH)\) has size \(O(\sqrt q)\): write \(\chi_q(H)=\#\{z:z^2=H\}-1\) and subtract the two additive sums of degree six and three, each bounded by the [complete polynomial Weil bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/). CRT multiplies these normalized bounds at \(L=qs\) for \(\Psi_L=\Psi_q\Psi_s\).

This does have a direct actual-input application to the **unmarked** own-\(p\) bank with \(\Psi_L\) inserted as a signed two-chord weight, but not a local saving on the genuine contact itself, where it equals \(1\). For actual own-\(p\) chords \(e=(x,y)\) with \(x\ne y\), write \(h_e=x-y\), \(D_e=x^3-y^3\), and put
\[
 U_p(\alpha,\beta)=\sum_e w_e\,e(\alpha D_e+\beta h_e),\qquad |w_e|\le1.
\]
In this line \(e(\theta)=\exp(2\pi i\theta)\). The signed quadratic profile of its chord differences has exact expansion
\[
 \sum_{e,e'}w_e\overline{w_{e'}}\Psi_L(D_e-D_{e'},h_e-h_{e'})
                         e(\alpha(D_e-D_{e'}))
  = \sum_{a,b\bmod L}\widehat\Psi_L(a,b)
                       |U_p(\alpha+a/L,b/L)|^2 .
\]
The flat bound and orthogonality upper bound its absolute value by \(O(L\sum_\tau m_\tau^2)\), uniformly in \(\alpha\), where \(m_\tau\) counts the actual supported chords in a \((D,h)\bmod L\) cell. For a single \(q\), unit \(h\) and fixed \(D\bmod q\) constrain the base to at most two residues by the genuine quadratic \(D_h(y)\). Accounting for the actual common \(p\)-row and light \(pq\)-cells, the regular \(m_\tau\)'s are at most \(2p B_{pq}^2\). The one singular \((0,0)\) cell has \(W_{pq}\) actual chords. Thus the bound is \(\ll q(p B_{pq}^2 W_p+W_{pq}^2)\) where \(W_p\) now denotes the number of supported own chords, not the block total of the [row-bank alias note](both-open-row-bank-alias-and-mark-degree.md). At typical light scales this is \(M^\eta n^4/(P^2q)\). For \(L=qs\), impose the stated unit-\(h\) restriction on the supported own chords. There are at most four base residues for fixed \((D,h)\bmod L\), and ordinary \(L\)-injectivity of the actual retained set leaves at most one choice for each endpoint residue. Hence this version is \(O(L W_p)\).

These are signed unmarked estimates; they neither count the paired exact level mean nor justify dropping the genuine crossed contact when estimating its absolute \(\Psi_L\)-weighted mass. The arithmetic square condition above is stronger information than the ordinary characters alone, but the transfer needed to exploit it remains open.

As a finite sign and normalization check take \((p,q,s)=(5,11,17)\), \((x,x',y,y')=(1,12,6,57)\). Then \(u=-11,\ v=51,\ d=183250,\ H=40,\ N=8920000\); the two residues of \(N\) are \(1\bmod11\) and \(15\bmod17\), both nonzero squares. The four squared cells modulo \(187\) are \(1,144,36,70\); they are all distinct.

## 5. A forced cross-colour separation of exact squareclasses

The preceding equal-class upper can be incorporated into the
[rich-colour hierarchy](paired-both-open-four-exclusive-primes.md#a-hierarchy-many-disjoint-colours-each-itself-a-rich-exact-fibre),
at the true fifth-power threshold. More precisely, for each
fixed integer \(k_0\ge1\), one can require that no product of
at most \(k_0\) chosen whole-defect classes from **distinct**
colours is a rational square. This does not assert separation
of all classes within a single fully locked colour.

Work in the record hierarchy with \(a>0\) small and the same
nonzero exact \(p,d\). Keep its high \((p,d)\) fibres and
internally rich colours as before. Let \(K=K_p(d)\) be a
true profile there and \(K_e\) its subdivision by the signed
squarefree class \(e\) of \(N\). The bound in §2 gives
\[
                  \sum_{p,d,e}K_e^2\ll_\eta M^\eta E_{\rm joint}.
\]
In particular the sum of \((\max_e K_e)^2\) has this bound.
The pairwise bad record mass is \(O(T M^{-c})\) for some
\(c>0\) after the prescribed long/primitive prunes; one can
also include the [auxiliary sign separation](auxiliary-score-divisor-record-cuts.md)
there with a smaller \(c\). Both bounds hold before any
probabilistic selection. Averaging against \(K^2\) over the
high fibres, whose total square is \(\gg T/(P^2(\log n)^{O(1)})\),
gives a single high \((p,d)\) on which both the pairwise bad
fraction is \(O(P^2 M^{-c}(\log n)^{O(1)})\) and
\[
           \Lambda:=\frac{\max_e K_e}{K}
              \ll_\eta M^\eta P\sqrt{E_{\rm joint}/T}.
\]
To obtain both simultaneously, exclude fibres with either
nonnegative quantity more than four times its \(K^2\)-weighted
mean, applying this to the **square** of the displayed ratio.
For any density use \(E_{\rm joint}\ll M^\eta n^5\);
at critical density Lai–Wu improves the power by an extra
\(n^{-1/47500}\) in \(\Lambda\). In either case \(\Lambda\) is
power-small for sufficiently small own \(a\).

Now sample \(r\) colours and \(m\) blocks within each exactly
as in the cited hierarchy. For any drawn position the marginal
probability of one actual labelled block is at most \(2/K\)
because at most half of the colour has been forbidden by its
earlier internal deletions. Different clusters are independent
at this sampling stage. After fixing \(j-1\) positions in
different clusters, the event that a last position in another
cluster makes their \(j\)-fold product a square has probability
at most \(2\Lambda\): it requires a single exactly determined
class in that cluster. This includes \(j=1\), where the
required bad class is simply the trivial one. The union bound
over all such products of length \(j\le k_0\) costs
\(O_{k_0}((rm)^{k_0}\Lambda)\). Choose \(r,m\ge n^\rho\) for
\(\rho>0\) sufficiently small against this additional power
gain, also keeping all prior hierarchy union bounds with
total less than one. This gives the deterministic selection.

Thus at the same exact \(p,d\), each colour still has
internally spread true crossed scores with both nonzero
square tests, every cross-colour pair is long and primitive,
and classes drawn from different colours avoid all bounded
multiplicative relations modulo squares. In particular the
two tests per actual colour do **not** force a common
rational squareclass, a fixed finite list, or a fixed
bounded-rank cluster across the extracted colours. This is
again an inverse; the actual generic mean on these many
independent classes is not established.
