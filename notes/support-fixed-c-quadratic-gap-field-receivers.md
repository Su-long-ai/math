# Same-level quadratic gap fields: exact and same-native polynomial receivers

This is a branch for an actual fixed cubic level, not a proof of the unconditional \(n^5\) eighth moment. It yields an exact line cap and a same-native modulus curve cap on a **specified single** quadratic gap field. It does not assert that a deep field class lies on any such curve. No uniform improvement over the unrestricted per-level \(M^{o(1)}n^{3/2}\) square-graph estimate is claimed.

## Physical variables and the two quadratic norms

Let \(f(z)=z^3+\kappa z\), \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^{O(1)}\), \(L=M^{o(1)}\). A fixed integral change of coordinates reduces a fixed integral cubic to this form up to fixed factors (so \(M,L\) change only by harmless constants). At the exact nonzero integer level
\[
 f(a)-f(x)-f(b)+f(y)=c
\]
use the literal nonzero gaps \(r=a-x,\ s=b-y\) and midpoint sums \(P=a+x,\ Q=b+y\). Thus the signed cancellation gap in a sum-of-two-chords convention is \(-s\) and its quadratic field is \([r s]\); if the two signed gaps are called \(r,s\) with a plus between them, use \([-rs]\) instead. No squareclass of the quartic discriminant is used.

Fix a signed squarefree integer \(D\ne0\) representing \([rs]\), including \(D=1\) for a split norm. On any occupied chart \(D\) has polynomial height. With \(d=\gcd(|r|,|s|)\mid c\) write uniquely
\[
        r=d D_1 u^2,\qquad s=d D_2 v^2,\qquad
        D_1D_2=D,\quad (u,v)=1,\quad u,v\ge1,
\]
where \(D_i\) are signed coprime squarefree integers. In fact \(D_1 u^2,D_2 v^2\) are coprime as integers in absolute value. There are \(L\) choices of the chart \((d,D_1,D_2)\). Put
\[
 \mathscr N=4c-r^3+s^3-4\kappa(r-s)=3rP^2-3sQ^2 .
\]
Work first on the nondegenerate branch \(\mathscr N\ne0\). At fixed \(r,s\) the true midpoint solutions cost \(L\) uniformly, by the usual binary norm bound. Indeed \(aX^2+bY^2=N\ne0\) of polynomial height turns into an ideal norm in \(\mathbb Q(\sqrt{-ab})\), with at most \(\tau(|aN|)\) possible ideals and \(O(\log M)\) relevant units uniformly (or elementary factorization for the split case). A fixed pair of midpoint sums recovers all four original roots. When \(\mathscr N=0\), the univariate cubic \(g(t)=t^3+4\kappa t\) gives \(g(r)-g(s)=4c\); enumerate \(r-s\mid4c\) and solve the remaining genuine quadratic to price the entire gap-pair list by \(L\). For each such pair \(P,Q\) lie on at most two real lines, and the first raw root fixes \(P\), so this branch costs \(Ln\) **globally** and is separated from the sharper line caps below.

The known ceiling follows directly. Fix \(d,D_1\); the raw bipartite graph \(a-x=dD_1u^2\) has common-neighbour count \(\ll L\) for any two distinct \(a\)'s, by taking a nonzero difference of squares. Cauchy gives at most \(Ln^{3/2}\) edges. Each such edge has at most \(L\) lower partners when its lower shifted score is nonzero, by the standard exact cubic chord divisor bound. The zero-score exceptions occur only at boundedly many nonzero-gap pairs of a fixed cubic: \(f(z)-f(w)=0\), \(z\ne w\), gives \(z^2+zw+w^2=-\kappa\); choosing the opposite score at that fixed nonzero \(c\) then again costs \(L\). There is a second, height-only bound: if \(|r|\le R,\ |s|\le S\), at most \(L\sqrt{RS/|D|}\) gap pairs occur, from the permitted ranges of \(u,v\). In particular the nondegenerate bound is
\[
           L\min\{n^{3/2},\,M/\sqrt{|D|},\,\sqrt{RS/|D|}\}.
\]
At \(M\asymp n^2\), a single field of depth \(n^{1+\delta}\) therefore necessarily has \(|D|\le L n^{2-2\delta}\). It does not follow that the smaller field classes are shallow.

## New exact receiver: any non-axis affine line costs only \(L\)

For a literal non-axis affine line in the \((r,s)\)-plane, write \(\alpha r+\beta s=b\) with \(\alpha\beta\ne0\). If there are at least two distinct true gap points on it, their difference recovers a polynomial-height primitive integer presentation of the line regardless of how its original real normal was selected. With at most one gap point the first norm directly suffices. If \(b=0\), only one genuine reduced ratio is allowed; \(d\mid c\) recovers the possible full gap pairs. If \(b\ne0\), use the **second** nonzero binary norm
\[
          \alpha D_1 u^2+\beta D_2 v^2=b/d .
\]
It has only \(L\) actual \((u,v)\), then the first norm prices every lift. Thus any menu of \(J\) non-axis affine lines costs \(LJ\) physical rows, with no arithmetic or early-choice constraint on the menu. This is stronger than the \(Ln\) sublevel cap for an arbitrary unfixed field. Axis lines naturally cost up to \(L\min(\sqrt M,n)\), not \(L\): the genuine construction below has a fixed first gap.

Consequently a chosen scalar closure \(h=r-s\) spends only \(L\) rows. If \(X\) exceeds a fixed polynomial-dependent constant and the four positive raw roots of each row are all in \([X,2X]\), and some interval of length \(H\) contains its four roots (the interval may be **different on every row**), Taylor about its first actual root gives \(c=(3a^2+\kappa)h+O_f(X H^2)\). Thus the true same-field count on these rows is
\[
             \ll L\bigl(1+|c|/X^2+H^2/X\bigr).
\]
For example at \(X\asymp n^2,\ H\le n^{3/2-\eta},\ |c|\le n^{5-\eta}\) the nondegenerate stock is power-small below \(n\), without any common placement of the raw windows. This is a conditional geometric regime, not a supplier of short windows in an arbitrary alphabet.

## New same-native receiver: a late modular curve also costs \(LK\sqrt M\)

Suppose \(p>2\sqrt{2M}\) and the rows under consideration have \(p\nmid rs\). In particular the latter holds **at the same ordinary native prime \(p\mid c\)** on a physical roster with all distinct score residues: a true nonzero chord with \(p\mid r\) or \(p\mid s\) would repeat its endpoint score residues. The proof does not divide by \(c\bmod p\). On every surviving chart \(p\nmid dD_1D_2\).

Let \(F(R,S)\) be any nonzero polynomial mod \(p\), of literal total degree at most \(K\), chosen after seeing \(p,c,D\) and the complete real roster. For each \(u\) giving an actual \(r\), unless \(F(r,S)\) vanishes identically there are at most \(K\) allowed \(s\)-residues. Each gives at most two permitted \(v\) (root of a unit-scaled square congruence, with \(v<p\)). There are at most \(K\) exceptional \(r\)-residues, by any one nonzero coefficient in \(S\), and each has at most two actual \(u\). Enumerating all \(v\) on the exceptional columns costs the same. The first norm and the actual divisor charts now yield
\[
 \boxed{\,\#\{\text{physical nondegenerate rows with }F(r,s)=0\bmod p\}\ll L K\sqrt M.\,}
\]
The same estimate holds for a nonzero real polynomial without a modulus, by replacing residue root counts with real root counts. This receiver is not the earlier gap-gap-score “missing axis” surface result: the field restricts the actual gap coordinates to integer squares at the outset, there is no condition on the curve's boundary, and \(K\) may grow. At critical height with \(Q\ge n^{1+\delta}\), it can exclude any supplied \(K\ll n^{\delta-\epsilon}\) curve on the same prime. No such curve is produced here.

A mixed-orientation version works for squarefree \(q>\sqrt{2M}\), if the polynomial is nonzero modulo **every** prime of \(q\), and all relevant real rows have \((q,rs)=1\). For each prime \(p\mid q\) and fixed chart either \(F(r,S)\) is the zero polynomial (so the true \(u\) has at most \(2K\) choices mod \(p\)), or, conditional on \(u\), \(v\) has at most \(2K\) choices mod \(p\). Partition primes into factors \(q_1 q_2=q\) according to these two cases. CRT counts at most
\[
 (2K)^{\omega(q)}
 (1+U/q_1)(1+V/q_2),\qquad
 U=\sqrt{2M/(d|D_1|)},\quad V=\sqrt{2M/(d|D_2|)}.
\]
The product in parentheses is \(\ll1+U+V\) since \(q>\max(U,V)\). Sum partitions to obtain \(L(4K)^{\omega(q)}\sqrt M\) for arbitrary squarefree \(q\) of polynomial height, with \(L\) absorbing \((4K)^{\omega(q)}\) for fixed \(K\). If \(q\) has at most \(b\) prime factors the factor is \(O_b(L K^b)\). For \(q=p\) use the sharper single-prime argument. No bound of this shape is asserted for arbitrary large prime-power moduli whose base prime is small.

There is also a bank-averaged sharp-modular-line consequence of the exact \(L\) cap. Freeze the \(U_0\) actual rows at one \(c,D\), and at each of \(B\) distinct primes \(p>2\sqrt{2M}\) allow an arbitrary menu of \(J\) lines with both coefficients nonzero mod \(p\). We can allow a filtered roster at each prime with \(p\nmid rs\). Inside each selected modular bin, an actual real axis line has only \(L\) rows: fixing one gap fixes the opposite residue and thus at most two opposite square roots per divisor chart. Any real nonaxis line already has only \(L\) without a prime. From any disjointly assigned bin of weight \(w\gg L\), choose three physical rows with nonzero affine gap determinant in \(\gg w^3\) ordered weighted ways, discarding collinear choices by the same caps. This integer determinant has polynomial height and is divisible by every corresponding prime where the triple lands on a line. Divisor counting and Hölder over bins give the average menu upper
\[
             \ll L J+ L J^{2/3}U_0 B^{-1/3}.
\]
The statement applies also to original record weights in \([0,1]\) with \(U_0\) a bound on the unweighted frozen population. It does not replace an independently supplied bank by a large number of copies of the one marked prime.

## Genuine nonsplit endpoint and arithmetic boundary

A pure-cube family with four positive, pairwise distinct real roots per tuple is
\[
 (a,x,b,y)=(21v^3+1,\ 21v^3-1,\ 15v^2,\ 9v^2),\qquad v=1,\ldots,m .
\]
It has exact \(c=2\), gaps \(r=2,\ s=6v^2\), \(d=2\), fixed nonsplit field \(\mathbb Q(\sqrt3)\), and all reduced ratios distinct. The midpoint norm is \(\mathscr N=216v^6\ne0\). Taking the original raw set to be the union of these four lists gives \(n\le4m\) and \(m\) distinct genuine records on the same very field and \(c\). So a universal \(o(n)\) bound without height factors would be false even there, and an exponent below 1 up to \(M^{o(1)}\) is false in the polynomial-height range. Its raw height is \(\asymp n^3\), not critical \(n^2\); neither a superlinear counterexample nor a fixed-c upper growing like \(n^{3/2}\) is exhibited.

For \(\kappa\ge0\) the exponent-three degree in this particular polynomial construction is minimal. Suppose the four roots are rational polynomials in a real variable, the exact level is the same nonzero constant and the gap field is constant in \(\mathbb Q(t)\). Any common polynomial factor of \(r,s\) would divide the nonzero level, so their polynomial gcd is one. Each gap is therefore a nonzero constant times a square polynomial. If raw degrees are at most two, each square root of a gap is either constant or linear. Two nonconstant, same-sign gaps are impossible: at the two real roots of the respective linear polynomials, strict increase of \(f\) forces opposite weak signs of \(c\). If the gaps have opposite signs, their two score contributions add with one sign and cannot stay bounded as either gap grows. If one gap grows and the other is constant, the first chord's cubic term alone grows like \(|t|^6\) with its sign while the constant-gap score grows at most \(|t|^4\). Finally two constant gaps and \(\mathscr N\ne0\) factor over \(\mathbb C[t]\) into two polynomials with nonzero constant product, so both midpoints are constant. This is an identity-level obstruction, not a claim that all integer points in a field are on low-degree parametrizations.

## Literature and remaining gap

[Original Lai–Wu v2, arXiv:2611.32210](https://arxiv.org/abs/2611.32210) gives a weighted two-phase cubic restriction upper, not the single fixed nonzero \(c\) count with the two specified square gaps. The [AABL square-translate paper](https://arxiv.org/abs/0905.0135) concerns the underlying square graph and does not consume the cubic shift; indeed a dense interval already has \(\gg n^{3/2}\) true square-distance edges before imposing this shift. The claimed recent [Hexagon square-sum improvement](https://hexagonmath.org/2612.00884v1) is withdrawn and its stated black boxes are “statements only” with proof bodies omitted, so it is not used. The existing [global original squareclass-separation](https://github.com/Su-long-ai/math/blob/d57a1a139818fea9b5e6755c1995a5d806e269f5/notes/original-rational-squareclass-independence-on-the-eight-roots.md) can suppress same-field squared mass after summing all real \(c\)'s on a hypothetical global excess: the equality of two fields is a product of four actual raw-gap ports being a square. The global change of pairing does not preserve one frozen \(c\); it does not yield a uniform \(Ln\) per field on that one actual level. No first proof of that global effect is claimed here.

The sharp unresolved subcase is a fixed small \(D\), nonzero \(c\), broad dispersed square gaps on both sides, no short linear/curve menu, and sparse raw set of critical height. The local filters and explicit family above delimit it, not solve it.

## Exact integer regression

[GitHub Actions 48867149838, job 150273446780](https://github.com/Su-long-ai/math/actions/runs/48867149838/job/150273446780) passed at test commit `7f2419f381cf59d803774177cb6f645e88bbad3d`. The [script](../experiments/support-fixed-c-quadratic-gap-field-receivers.py) verified 120 genuinely nondegenerate (c=2, D=3) rows on 480 distinct positive raw roots. A separate exact level from the raw interval of 110 roots has (c=3051=27cdot113), (D=10), and 26 private rows using that same ordinary native prime 113, with no raw gap divisible by it. The three actual gap points ((1,10),(2,5),(5,8)) have affine determinant 18. A late non-axis line captured six original rows, and a composite (7cdot11) test with opposite vertical/horizontal orientations retained two live original rows. These samples verify literal identities and cutoff roles, not the uniform asymptotic bound by fitting data.
