# A primitive critical-height endpoint with large actual signed nonprincipal active mass

This is an endpoint obstruction to cancellation in the original cubic operator, **not an eighth-moment excess**. It keeps one static original alphabet, one actual high scalar band, true positive \(C\)-labels, and the full signs of the six original readings. It shows why a uniform upper \(L_p(a)-L_{\mathrm{exact\ self}}=o(T/P)\) cannot hold across all cubic endpoint inputs, even when every contributing nonzero lag is outside the \(p^3\) deep residue. It does not rule out an upper with additional \(O(n^4)\) room, a deterministic numerator, or a hypothesis of fixed-power eighth excess.

## 1. Actual original stock at critical raw height

Let \(f(x)=x^3,\ d=n,\ A=d[1,n]\cup\{1\}\), so \(M=n^2\), and its raw difference gcd is one. Write \(F_0(\theta)=\sum_{x=1}^n e(x^3\theta)\). The dense cubic eighth moment satisfies \(\int|F_0|^8\asymp n^5\) with fixed constants: a short arc at zero gives the lower; see [Brüdern–Wooley, §2, (2.5) and (2.8)](https://www.math.purdue.edu/~twooley/publ/5cubes3.pdf) for the dense Weyl-sum upper, using Boklan's genuine minor-arc mean and the convergent Euler sum \(\sum_q q\psi(q)^8\) on the major arcs. The displayed \(\psi(p^j)\) has first nontrivial Euler terms \(O(p^{-3})\) or smaller. This invocation is only for the **demonstrator's full interval**, not an upper imported onto a sparse arbitrary alphabet. The map \(\theta\mapsto d^3\theta\) preserves Haar, and adding the singleton changes the norm by at most one. Thus \(T(A)\asymp n^5\).

Fix a sufficiently small absolute \(\varepsilon_0>0\), and take the actual symmetric band
\[
 \Omega=\{\theta:\|d^3\theta\|\le\varepsilon_0/n^3\}.
\]
It has measure \(2\varepsilon_0/n^3\) and original amplitude \((1-O(\varepsilon_0))n\), so it is a genuine dominant band up to constants. The actual Fourier readings \(c_s=\mu^{-1}\int_\Omega e(s\theta)\,d\theta\) satisfy
\[
   c_{d^3 v}=\operatorname{sinc}(2\pi\varepsilon_0v/n^3),
   \qquad c_s=0\quad(d^3\nmid s).
\]
They are \(\ge0.99\) for all original score labels used below, by fixing \(\varepsilon_0\) small enough. In particular each nonzero chord involving the singleton has literal weight zero. Take the static \(D'\) of all nonzero directed core chords, with their actual raw lifts, and the single positive-reading dyad of all nonzero actual \(C\)'s (all \(c_C\in[0.99,1]\)). For fixed \(k\), \(|kD'-kD'|=O_k(n^3)\) because the integer score labels are \(d^3\) times a bounded interval of length \(O_k(n^3)\). The small additive support is genuinely on the same lifted physical stock.

Use inert primes \(p\equiv2\bmod3\), \(p\asymp P=n^{1+\eta}\) for fixed \(0<\eta<1/3\). The prime bank is polynomially large by the prime number theorem in that fixed progression. On the core, raw and cube scores are injective up to sign modulo \(p\) since \(p>2n\) and \(d\) is a unit. The singleton also satisfies that palette on all but \(O(n)\) such primes: a failure gives \(p\mid dk\pm1\) for some \(1\le k\le n\), each integer naming \(O(1)\) bank primes. Thus no alias was secretly used.

## 2. Nonzero native mass before and after the physical gates

In **unscaled integer labels**, let \(r(s)\) count nonzero directed pairs of distinct roots in \([1,n]\) with score \(s\), and let \(R(v)=(r*\widetilde r)(v)\) count ordered pairs of such chords whose score difference is \(v\). Thus \(R\) is a true four-slot count. Squaring \(R(v)\) independently chooses two physical pairs of chords of equal difference; their recut rows are \(E=(U,R_{\rm low})\), \(F=(U',R'_{\rm low})\) with the same exact \(C=U-R_{\rm low}\) and \(t=U-U'=R_{\rm low}-R'_{\rm low}\). The condition \(p\mid v\) is exactly the original native condition \(p\mid t=d^3v\).

Let \(H=(|F_0|^2-n)^2\), whose Fourier coefficients are exactly \(R(v)\). The ordinary projection \(\Pi_p H=p^{-1}\sum_{j=0}^{p-1}H(\theta+j/p)\) has mean \(R(0)\ll Ln^2\). On each of \(p\) disjoint intervals of radius \(\asymp n^{-3}\) about \(b/p\), the projection is \(\gg n^4/p\) because one actual dense \(H\)-term is that large. Since \(n^4/p\gg Ln^2\), its variance gives the **nonzero** lower
\[
       \sum_{p\mid v,\ v\ne0} R(v)^2\gg n^5/p.                         \tag{1}
\]
This does not infer off-self mass by ignoring the ordinary \(t=0\); that term has already been subtracted in the variance.

Here are the actual gates. They preserve the constant in (1) on almost every prime of the bank.

* Inside a four-slot representation of a fixed \(v\ne0\), repeated raw roots cost \(\ll Ln\) by the true binary sums/differences. The total repeated representations over \(v\) is \(O(n^3)\), and their squared count is \(\ll Ln^4\). By integer divisor averaging over the prime bank, their squared *native nonzero* count is \(\ll Ln^4/P\) for typical primes. The full \(\sum_{v\ne0,p\mid v}R(v)^2\ll LT/P\) on the same typical primes. Cauchy gives an \(o(n^5/P)\) number of octuple pairs touching an internal repeat.
* For cross repeats, prescribe one actual shared root \(x\) and mark its slots in the two four-slot representations. Summing the squared fixed-\(x\) fibre over exact \(v\) is at most \(O(T_6)\) by Parseval for the three remaining cubic scores, regardless of the prescribed signs. Sum over \(x\) and apply the same static divisor average on nonzero \(v\); the total native cross repeats is \(\ll L nT_6/P\ll Ln^{4.5}/P=o(n^5/P)\), since \(T_6\le(T_4T_8)^{1/2}\).
* If \(C\equiv0\bmod p\), all four true chords have the same nonzero score residue. For each of three selected chords, the fourth exact score is determined and has \(L\) lifts; thus this costs at most \(L\sum_{u\ne0} N_u^3\), where \(N_u\) counts actual ordered pairs \((x,y)\in[1,n]^2\) with \(x^3-y^3\equiv u\bmod p\). The smooth Fermat curve \(x^3-y^3=u\) at \(u\ne0\) has complete nonconstant linear additive sums \(O(\sqrt p)\), by [Bombieri's curve bound](https://doi.org/10.2307/2373048): on the smooth projective cubic a nonconstant linear phase has a simple pole at at least one of the three distinct infinity points. Completing the two actual intervals gives \(N_u\ll n^2/p+\sqrt p\log^2p\ll n^2/p\) for \(\eta<1/3\). (At \(u=0\) the inert cube map and \(p>n\) give no nonzero chord.) Consequently the bad mass is \(\ll Ln^6/p^2=o(n^5/p)\). This argument only uses interval completion on this demonstrator, not on arbitrary sparse inputs.

If a static raw-role chart is also required, color the raw roots once and prescribe four different slot colors in each row, identically in the two rows. Each already proper actual octuple has probability \(4^{-8}\) of surviving. Averaging the sum over the entire bank chooses one static coloring whose **bank mean** off-self remains \(\gg T/P\). Every subsequent nonzero block on this chart is private by the same score-injection argument. This does not assert that after the coloring the constant-factor lower holds on every prime.

For prime averages one may fix a divisor loss \(L=n^{o(1)}\) absorbing the bank's logarithm and a slowly growing Markov cutoff. The losses just displayed still have fixed power margins. The surviving **eight-private real weight-six** mass before choosing phase is therefore \(\gg T/P\) on almost every bank prime, with constants. If one additionally insists on one fixed \(n_C\)-multiplicity interval, a dyadic pigeonhole **over the prime bank first**, followed by the static divider bound, supplies one such exact C interval with \(\gg T/(LP)\) proper pairs on \(\gg P/L\) primes and \(\sum_C n_C^2\gg T/L\). That substatement rules out a fixed power saving on the multiplicity dyad, not an arbitrary little-o on that smaller dyad alone. The strict little-o obstruction uses the whole specified, single positive \(c_C\) reading interval.

## 3. Primitive active character, with NO offzero deep aliases

For each actual \(p\) take the primitive second quotient numerator \(a_p\equiv d^{-3}\pmod{p^2}\), a unit. Since \(t=d^3v\) and \(p\mid v\), its exact phase is
\[
        e(a_p t/p^3)=e(v/p^3)=1+O(n^3/P^3)
\]
uniformly on **all** original native offzero core records. Both orientations are retained, so the coefficient is real. None of these nonzero \(t\)'s is divisible by \(p^3\), because \(p\nmid d\) and \(0<|v|<2n^3<p^3\). All six actual readings still have their original values \(\ge0.99\). Hence on almost every bank prime
\[
        L_p(a_p)-L_{\text{exact }t=0}\gg T/P
\]
on the stated full positive C-family, and its proper subpopulation alone has the same lower. This is strict against little-o **after the exact self**. The active reciprocal of the ordinary cubic scale is the mechanism. It is not a row/source gauge, a replacement of original signs, or an \(a\) chosen separately per edge. It is an allowed primitive native numerator chosen separately per prime. A theorem imposing a polynomially bounded **common** numerator, or a larger \(O(n^4)\) self allowance, is not contradicted by this example. In fact, for one positive polynomial-height integer \(a\), the same low-detuning mechanism \(|a d^3\bmod p^2|_{\rm least}\ll P^3/n^3\) can occur at only \(O(Ln^{3\eta})\) of the bank primes: each of the \(O(P^3/n^3)\) possible integer residuals \(b\) gives a nonzero polynomial-height integer \(a d^3-b\) divisible by \(p^2\), thus at most boundedly many names. Since \(\eta<1/3\), this is a power-small fraction of the bank. The adaptive numerator cannot be quietly interpreted as one robust common polynomial-height resonance. Since \(T\asymp n^5\), the example also does not refute an upper asserted only for a fixed-power excess. No bound on arbitrary sparse critical inputs has been proved.

### A real narrower core can hide inside the full primitive score lattice

Here is a variation with the same frozen \(A\) and core, no dead singleton chords in the true positive dyad, and full upper-roster gcd one even after static role coloring. Instead of all comb centres, keep only the symmetric centres \(r/d^3\) with \(|r|\le c_1d^3\) for a sufficiently small fixed constant \(c_1>0\), at the same arc half-width \(\varepsilon_0/(d^3n^3)\). The band remains dominant up to a fixed constant. At an exact score \(d^3s+u\) its true reading is
\[
 \operatorname{sinc}\!\left(2\pi\varepsilon_0(d^3s+u)/(d^3n^3)\right)
 \cdot {1\over 2\lfloor c_1d^3\rfloor+1}
          \sum_{|r|\le c_1d^3}\cos(2\pi u r/d^3).
\]
For all actual six-score labels, \(|u|\le 8\) and \(|s|\le O(n^3)\), so the readings remain \(\ge0.99\) after reducing the two fixed constants. In particular the actual singleton chords now appear with positive weights. The old core keeps exactly its original coefficient values. All extra original octuples involving the singleton cost \(O(T_7)\ll Ln^{17/4}\) on the full exact equation; summed over their native nonzero valuations they mark only boundedly many primes each. Thus their whole-bank mean is \(o(T/P)\) and cannot cancel the core lower.

To see that this also survives the *actual* global-roster primitive detuning test, reserve raw upper tail \(d\), upper heads \(2d,3d,4d,nd,1\), and lower chord with score \(R=d^3(6^3-5^3)\); prescribe their four disjoint role colors. Each of these five genuine rows has an actual positive exact C coefficient, and its C is a native unit for all but \(O(1)\) primes. Before choosing the remaining coloring, remove the phase-test octuples incident to any of those finitely many reserved roots at cost \(O(T_7)\) over the original exact equation, then the same native divisor average; the random remaining colors still retain a constant fraction of bank mass. The reserved actual rows are nevertheless in the final row stock. Their upper scores \(7d^3,26d^3,63d^3\) have differences generating \(d^3\); the singleton score \(1-d^3\) makes the true upper-roster gcd exactly one; the \(nd\) head gives primitive width \(\asymp n^6\). Still the thick core retains its old response at \(a_p\equiv d^{-3}\bmod p^2\). In this modified whole roster, \(a_p\) is well outside the narrowly defined global primitive rational arcs: if \(h_0<p\), then \(p^2\|h_0a_p/p^2\|\ge1\), whereas \(\Lambda p^3/W\ll1\) for any sufficiently small fixed-power \(\Lambda\).

Hence merely leaving the arcs of the largest global primitive lattice is a necessary/exclusion refinement, not a full receiver. The genuinely relevant subalphabet \(d[1,n]\) of size \(n\) still hides a tighter primitive lattice, which an upper must detect or handle. This is an endpoint instance with one large core, not a construction evading a test of every large original subalphabet.

## 4. What the raw p-adic lift can currently pay

The same gap gate is unconditional on the actual private palette for centered \(f(x)=x^3+\kappa x\). If \(j=x-y=x'-y'\) is unit, with \(m=x+y,\ m'=x'+y'\), then \(4t=3j(m-m')(m+m')\). On an actual signed-private chart, the sums cannot both vanish modulo \(p\); indeed if one vanishes modulo \(p\), the same raw-gap class implies identical or signed-reflected slots already. Even without using that stronger exclusion, if only one vanishes, \(p^3\mid t\) would force \(p^3\) into one nonzero integer factor of size \(O(M)<p^3\). Thus no deep generic same-gap branch. Varying actual gaps are a different problem.

For fixed unit low digits \(x_0,y_0\) of two unknown roots, and a fixed chord residue \(g\not\equiv0\bmod p\), actual pure-cube depth three reduces to
\[
   A X-BY+u+p(CX^2-DY^2)\equiv0\pmod{p^2},
   \quad A=3x_0^2,\ B=3y_0^2,\ C=3x_0,\ D=3y_0.
\]
Depth two puts the high digits \(X,Y\) in an integer affine lattice of index \(p\). A shortest nonzero lattice vector \(v=(r,s)\) has length \(O(\sqrt p)\) by the geometry of numbers; it is primitive over the integers (any nonunit common divisor would divide it inside the lattice too). On a true lift box of side \(H_0=O(M/p)<p\), all points lie on \(O(1+H_0/\sqrt p)\) actual lines of direction \(v\): the determinant of \(v\) and a difference of two points is a multiple of \(p\) of size \(O(H_0\sqrt p)\). Along each such integer line, the depth-three equation becomes a genuine quadratic modulo \(p\) after division by \(p\), with leading coefficient \(C r^2-Ds^2=3x_0r^2(1-(x_0/y_0)^3)\not\equiv0\bmod p\), by \(g\ne0\bmod p\). Thus the *ambient* chart has \(O(1+H_0/\sqrt p)\) solutions per known low pair. This calculation retains the true integer carry. It does **not** create an extra probability for a frozen sparse support that already assigns at most one high-lift pair per low pair. At \(M\sim n^2\), \(p\sim n^{1+\eta}\) with \(\eta<1/3\), the ambient bound can still grow as a power while actual selection has one candidate. This is why the simple Hensel carry argument alone does not yield the sought normalized whole-bank upper.

One positive conditional whole-bank deep estimate for the actual six weights is available from the [moving-coefficient fourth norm sieve](https://github.com/Su-long-ai/math/blob/00ed1eda528725b392b699de800a43e1257f4ba9/checkpoints/original-cubic-spectrum-on-sublinear-prime-squares.md) (7). Freeze a true C multiplicity interval \(n_C\asymp K\) before prime selection. Its true exact nonzero native octuple count at fixed \(t\) is at most \(L T/K\), since a full source row and \(t\) fix both other chord scores exactly. Across the whole bank, every nonzero deep \(t\) has \(O(1)\) marks and the total exact octuple mass is at most \(LT\). With \(Z=\max|t|\),
\[
 \sum_p\Big|\sum_{\substack{p^3\mid t\\t\ne0}}(\text{actual six-weight coefficient at }t)\Big|
 \ll L\,T\sqrt{\frac{Z/P^3}{K\sqrt\mu}} .
\]
Indeed Cauchy uses the square sum \(LT^2/K\) of actual raw counts against the stated sieve's \(\sum_{p,p^3\mid t\ne0}|c_t|^2\ll L(Z/P^3)/\sqrt\mu\). All other actual signed readings are bounded by one. This is an **absolute estimate on that true depth**, and includes the exact same original untruncated \(c_t\). For near-full amplitude at critical height, \(T=n^{5+\delta}\), \(K\gtrsim n^{1+\delta-o(1)}\), \(P\) close below \(n^{1+\delta}\), it yields typical depth-three offzero \(o(T/P)\) with a power when \(\delta>7/9\). It is not the stronger threshold for the earlier two-chord *first* Gram, and it does not control the remaining active part.

## 5. A genuine excess can avoid this low-detuning mechanism

There is a precise selection refinement, using the physical chords rather than the primitive gcd of the whole raw alphabet. Suppose the genuine near-full excess and static BSG supply for the actual original six weights is in force: \(T=n^{5+\delta+o(1)}\), \(h=3-\delta\), \(V=n^{1-b+o(1)}\), \(b\le\delta^2/4096\), and \(p\asymp n^\rho,\ \rho=1+\delta/4\). Take \(k=\lceil4/\delta\rceil\) and \(q=p^2\). The true compact source retains \(m'\tau\gtrsim n^{2-14b}/L\) physical chord weight before choosing exact positive C-levels. The selected C dyad retains \(\sum_C n_C c_C\gtrsim(m'\tau)^2/L\); do not replace this by only its square-count lower. The static four-slot coloring can keep a constant fraction of that original row mass, and then Cauchy on the same multiplicity interval retains the requisite \(\sum_C n_C^2\) as well. The typical prime cleanings (score injection, no \(C\equiv0\)) keep it by static divisor averaging. Thus after these real pre-mode operations the actual upper-chord roster \(D_{*,p}\) has at least \(n^{2-28b}/L\) physical occurrences: each genuine upper chord has at most \(n^2\) lower partners, and the weighted row mass is \(\gtrsim n^{4-28b}/L\).

Let \(g_p=\gcd(D_{*,p}-D_{*,p})>0\) computed on its actual score labels, and \(W_p=\operatorname{diam}(D_{*,p})/g_p\). Some actual head of an upper chord has at least \(n^{1-28b}/L\) genuine tails from this roster. Their pairwise score differences are themselves true nonzero **binary** chords, on the centered progression \(g_p[-W_p,W_p]\). The [centered chord bound](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-centered-cubic-chord-progression-upper.md) therefore gives
\[
          W_p\ge n^{3-84b}/L .
\]
Raw modular score injection also shows \(p\nmid g_p\): if all upper scores were in one residue, at most \(O(n)\) physical upper chords could lie there (fix the head and solve the mate by injectivity), contradicting the actual upper roster. This is why it is legitimate to use the exact **p-clean** roster rather than extrapolating from a broader pre-prime primitive denominator.

On the true six-factor signed Gram, the exact k-fold lag support bound is \(H\le n^{h+(24+192k)b-\rho+o(1)}+1\); its positive principal is \(T/(Pn^{O(b)+o(1)})\), and the absolute whole mass is \(LT/P\) on typical primes. With \(b>0\), the quantitative small-power loss in the absolute-mass-to-principal ratio must be retained: from the actual-six principal bound \(T n^{-64b}/(LP)\), the \(2k\)-moment and the supremum bound give at least \(q/(H n^{128kb+o(1)})\) above-self sampled modes, not merely \(q/(HL)\). Principal removal must also use this same \(n^{128kb}\) loss. Consequently we discard the following bands with the quantitative slack adjusted, e.g. use \(b\le\delta^2/8192\) (the cutoff at the start can be strengthened to this value for this refinement).

For each \(1\le h_0\le n^{\delta/8}\), the condition
\[
       \Big\|h_0 a g_p/q\Big\|\le n^{\delta/8}p/W_p
\]
occupies at most \(O(1+q n^{\delta/8}p/W_p)\) grid positions: \(h_0 g_p\) is a unit modulo \(q\). Even their union is \(o(q/(H n^{128kb+o(1)}))\), since the interval-size ratio is
\[
     \ll L n^{-\delta+\delta/4+(108+320k)b},
\]
and the mesh term is power-small by \(q/H\) and the same slack. Therefore a genuine original above-self winner survives **outside all** these primitive-scale small denominator arcs. The endpoint inverse \(a_p\) of §3 is precisely a low-detuning mode on its true primitive lattice and is excluded in this excess refinement. This does not guarantee the motion of every individual lag nor exclude concentration in a different smaller sublattice or a folded deep packet. An upper against the surviving genuinely detuned active coefficient is still open.

## Regression

The [immutable script](https://github.com/Su-long-ai/math/blob/7403d42f515b148739e4f54f1b58c534346df38e/experiments/support_critical_endpoint_active_native_inverse.js) passed in [GitHub Actions job 149453090996](https://github.com/Su-long-ai/math/actions/runs/48630578716/job/149453090996). It directly enumerates actual eight distinct roots on several original inert prime marks for the endpoint family, verifies the true periodization identity, the original six weights, exact inverse primitive phases, and absence of deep aliases. At (n=72), four palette-clean primes (239,251,263,281) have respective proper counts (4383248,4231488,3898960,3674112), each with its literal positive six-weight primitive inverse output and no deep offzero term. Separately, the (p=17) fixture has (M=220<17^2), nonzero (t=-1387cdot17^3), and signed six-weight (>0.99999). The finite witness with \(p^2>M\), all eight raw residues private even up to sign, \(C\ne0\bmod p\), and all six signs positive has a genuine **nonzero** \(p^3\)-divisible lag. This latter witness only refutes an algebraic no-deep assertion; it says nothing about the global magnitude of that branch.
