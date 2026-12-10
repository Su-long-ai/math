# One-sided polynomial veto and Haar scale on the real distinct-prime fresh bridge

**The unrestricted eighth moment remains open.** On the [actual twenty-root bridge](https://github.com/Su-long-ai/math/blob/19981517f4606ae294709fd1b30c311f58693410/checkpoints/original-two-calibrated-primes-linked-by-fresh-cubic-roots.md), a single preassigned bounded-degree algebraic gate at the source prime costs only \(n^3\), although with distinct primes a single *arbitrary* source prediction gives only one row bound of size \(n^3\) against the trivial column bound \(n^4\). The key additional operation is to charge the source prime from an integer which is already visible at the **opposite** end. Section 3 gives a separate unconditional full-Haar calculation; it does not apply unchanged to the certified product of winning sets.

Write \(\mathcal L=n^{o(1)}\), with fixed heights \(n^{O(1)}\), and let \(P=n^{1+\beta}\) for fixed \(\beta>0\). Keep the original nonzero exact names \((p,t),(q,t')\), \(p\ne q\), \(p\mid t,\ q\mid t'\), the same true colour-1 and colour-2 chords \(d_i=f(x_i)-f(y_i)\ne0\), and the exact equation
\[
                         t'=t+d_1+d_2.                                   \tag{1}
\]
Every nonzero integer of the stipulated height has \(O(1)\) prime factors in the bank. Every fixed nonzero exact chord score has \(\mathcal L\) possible true chord lifts. For the original fixed polynomial \(f\), typical bank primes have full physical score collision count \(\sum_{b\bmod p}\#\{x\in A:f(x)\equiv b\}^2\le\mathcal L n\). Indeed the exact integer collisions cost \(O(n)\), and on summing nonzero differences over the bank only \(O(n^2)\) marked root pairs occur; discard the power-log or subpower-small fraction before the bridge selection. Thus any prescribed chord score residue, on either actual fresh colour and with no raw-injectivity assumption, has at most \(\mathcal L n\) lifts by Cauchy–Schwarz.

## 1. A one-sided degree-bounded veto

Fix a nonzero \(J(T,D)\in\mathbb Z[T,D]\) of degree at most a fixed \(D_0\), polynomial coefficient height. Primitive normalization is allowed if every prime dividing its content is separately removed. For the marked edge matrix of exact bridge counts let \(K_J((p,t),(q,t'))\) count those real fresh bridge pairs satisfying
\[
                              p\mid J(t',d_1).                            \tag{2}
\]
Restricting any true realizations further, including restrictions depending on both old octets, gives pointwise domination after the weights are put in absolute value. The assertion is
\[
                               \|K_J\|_{2\to2}\ll\mathcal L n^3.            \tag{3}
\]
The exceptional content primes need not occur in the proof: use the primitive polynomial from the outset. For a union of \(J_0\le n^{O(1)}\) supplied templates of uniformly polynomial height, discard the union of their \(O(J_0)\) content primes before calibration, or use the equivalently stated primitive gates. The bound is multiplied by \(J_0\). A polynomial depending on the source prime itself as an integer indeterminate is allowed, by specializing that variable at zero; the specialization must be nonzero. A fixed polynomial in \((t',d_1,d_2)\) also reduces to the assertion by substituting \(d_2=t'-d_1\) modulo \(p\), provided the resulting polynomial is nonzero.

**Regular columns.** First omit the \(O(D_0)\) integers \(T\) for which \(J(T,D)\equiv0\) in \(\mathbb Z[D]\); these are finite since some coefficient polynomial in \(T\) is nonzero.

* At a fixed source \((p,t)\), each true \(d_1\) outside \(O(D_0)\) residue values makes \(J(T,d_1)\) a nonzero polynomial modulo \(p\). For the exceptional residue values use any nonzero coefficient of \(J(T,D)\bmod p\) as a polynomial in \(D\). It is nonzero by primitivity. In a nonexceptional class there are at most \(D_0\) residues for \(T=t+d_1+d_2\), hence at most \(D_0\mathcal L n\) true \(d_2\); exceptional \(d_1\)'s themselves number at most \(D_0\mathcal L n\), with \(d_2\) unrestricted. The total is \(\mathcal L n^3\), since each resulting nonzero \(T\) carries \(O(1)\) possible original \(q\)'s.
* At a fixed target \((q,T)\), first choose actual \(d_1\). If \(J(T,d_1)\ne0\) in \(\mathbb Z\), its divisors in the bank give \(O(1)\) candidate **source** primes, without enumerating the bank. For each such \(p\), \(p\mid t\) forces \(d_2\equiv T-d_1\bmod p\), again costing \(\mathcal L n\). If \(J(T,d_1)=0\) exactly, there are only \(D_0\) possible scores \(d_1\) and \(\mathcal L\) true lifts, then \(n^2\) arbitrary true \(d_2\) and \(O(1)\) names \(p\) for the recovered nonzero integer \(t\). These are part of the same \(\mathcal L n^3\) column bound.

**Singular columns.** For each fixed exceptional integer \(T\), the source row has at most \(\mathcal L n^2\) pairs: (1) fixes \(u=T-t\), and the uncoloured exact fourth moment bounds the full four-score coefficient \(Q(u)\) by \(\mathcal L n^2\). Alternatively choose the first true chord and use the integer divisor bound for the second (nonzero) score \(u-d_1\). The target column has at most \(\mathcal L n^4\) pairs by choosing both true chords and assigning the prime from the recovered nonzero \(t\). The geometric mean of row and column bounds is again \(\mathcal L n^3\). This treatment does not require deleting the singular exact names or comparing their number to the true shell size.

A simpler reciprocal statement allows arbitrary per-source predictors \(\mathcal D_{p,t}\bmod p\) and separately arbitrary per-target predictors \(\mathcal D'_{q,t'}\bmod q\), each with at most \(J_0\) residues: the intersection defined by \(d_1\in\mathcal D_{p,t},\,d_2\in\mathcal D'_{q,t'}\) has each row and column at most \(\mathcal L J_0n^3\). In the one-sided version (2), no separate target prediction or bank interpolation is needed. It includes one global affine convention \(d_1=a t'+b\bmod p\) with rational polynomial-height coefficients away from their denominator primes, as well as its low-degree resultant replacements.

## 2. Comparison on the same calibrated stock

Let \(\bar B_p\) be the actual conditional mean packet of [the cross-prime checkpoint](https://github.com/Su-long-ai/math/blob/19981517f4606ae294709fd1b30c311f58693410/checkpoints/original-two-calibrated-primes-linked-by-fresh-cubic-roots.md), and write \(x_{p,t}=\lambda_{p,t}\phi_p(t/p^e)\), where \(\phi_p\) is the actual mean of the winning native phases. If the gate depends only on the indicated physical variables and **not** on a sampled numerator, its price at the conditional-mean stage is
\[
 \sum_{p,t,q,t'}|x_{p,t}|\,|x_{q,t'}|\,K_J((p,t),(q,t'))
      \ll \mathcal L n^3\sum_{p,t}|x_{p,t}|^2
      \ll \mathcal L v^2 S_0 n^3.
\]
Both estimates use the actual physical weights: any compatible old-ticket restriction independent of the numerators costs no more than the unrestricted absolute old-ticket product at fixed names (and the old phase has the same value on every ticket with those names). One can instead subtract the nonnegative support (2) before the existing phase-blind old-ticket balancing; its uniform rounding bound only improves via the reduced bridge counts. The separate signed moment lower has scale \(v^2 S_0 V^4/\mathcal L\). Thus a union of \(J_0\le n^{\delta-c}\) globally supplied templates (fixed \(c>0\)) is negligible, since \(V^4\gg n^{3+\delta}/\mathcal L\). This is valid in the \(e=1\) branch or with any fixed retained depth. The step does not assert a narrow template menu on enough mass, or an absolute veto at the same scale for an arbitrary **fixed** unaveraged vector with \(v\ll1\); for an unaveraged vector the direct bound is instead \(\mathcal L n^3 S_0\). After using the mean lower one may select simultaneous numerators on the new complement, by distinct-prime independence as in the checkpoint.

## 3. Full independent Haar in the \(e=1\) branch: exact second moment and conditioning gap

Let a symmetric retained packet of size \(\asymp_{\mathcal L}h\) per prime have at most \(O(g)\) exact lags in any one quotient residue \(b=t/p\bmod p^2\). Put \(\lambda_0\asymp_{\mathcal L}|\lambda_{p,t}|\), \(D=\sum_p h_p\asymp_{\mathcal L}Ph\), and \(S_0\asymp_{\mathcal L}\lambda_0^2D\). Let \(a_p\) be **independent Haar** on each \(\mathbb Z/p^2\mathbb Z\); this is not a choice of the certified winners. For ordered \(p\ne q\) define
\[
 M_{pq}(b,c)=\sum_{\substack{t/p\equiv b\bmod p^2\\t'/q\equiv c\bmod q^2}}
       \lambda_{p,t}\lambda_{q,t'}\,Q(t'-t).
\]
One may keep any fixed physical edge mask by replacing \(Q\) in each term by the retained fraction of those actual tickets/bridges, bounded by \(Q\) and independent of \(a_p,a_q\). The aggregate \(X=\sum_{p\ne q,b,c}M_{pq}(b,c)e(a_pb/p^2-a_qc/q^2)\) has zero Haar mean. In its squared modulus any singleton prime disappears since \(b,c\) are units. For each unordered prime pair the two ordered blocks can be combined by reversing and negating the residues, with an absolute factor two in the squared bound. Hence
\[
 \begin{split}
 \mathbb E_{\mathrm{Haar}}|X|^2
 &\le 2\sum_{p\ne q,b,c}|M_{pq}(b,c)|^2\\
 &\ll\mathcal L\lambda_0^4 g^2
             \sum_u Q(u)^2\,\#\{(p,t):t+u\text{ admits a retained }(q,t+u)\}\\
 &\ll \mathcal L\lambda_0^4g^2 D\,T_8 .
 \end{split}                                                               \tag{4}
\]
The middle bound uses Cauchy within each residue pair (at most \(O(g^2)\) true name pairs), then the nonzero \(t+u\) divisor cap; omission of the bounded name multiplicity is harmless after \(\mathcal L\). The Fourier coefficients of \(Q\) are the actual colour-restricted counts, so coefficientwise domination gives \(\sum_u Q(u)^2\le\int|F|^8=T_8\). At critical raw height \(M\le n^{2+o(1)}\), fixed \(p,q,b,c,u\) actually allow at most one exact \(t\), because the two conditions are \(t\equiv pb\bmod p^3\), \(t\equiv qc-u\bmod q^3\) and \(p^3q^3\gg M^3\) by a power. This uniqueness does not remove the \(g^2\) factor when different \(u\)'s in the same block are summed coherently. For an order-\(p\) version, use the occupancy \(g\) measured instead modulo \(p\); the CRT alone then gives \(1+O(M^3/(p^2q^2))\), not necessarily uniqueness.

Under the checkpoint’s two-digit calibration \(v^2\gg g/(\mathcal L h)\), \(T_8\asymp_{\mathcal L}\mu V^8\) and \(\mu s^2 h\asymp_{\mathcal L}1/P\). The fraction of full Haar vectors producing a sum of order \(v^2S_0V^4/\mathcal L\) is consequently at most \(\mathcal L/(P^2s^2)\) by (4) and Chebyshev (nontrivial only when \(Ps\) is power-large). But the certification does **not** use full Haar. For its product of conditional means, the natural direct comparison is
\[
 \left|\sum_{p\ne q,b,c}M_{pq}(b,c)\phi_p(b)\overline{\phi_q(c)}\right|
 \ll \mathcal L\lambda_0^2 v^2 D\sqrt{DT_8}.
\]
Here \(\sum_{p,b}|\phi_p(b)|^2=\sum_p\gamma_p^{-1}\ll\mathcal L v^2D/g\). Relative to the actual lower the displayed upper costs \(\sqrt{\mu D}\asymp_{\mathcal L}1/s\), which is not a gain. This explicitly separates arithmetic rarity under full Haar from nonprincipal modes on the selected positive stock. A new estimate must control that conditioning, or obtain a structural veto such as (2) on a sufficiently large part of the same signed supply. Neither follows just from the \(p^3q^3\) CRT.

## 4. Regression

The [readable JavaScript regression](https://github.com/Su-long-ai/math/blob/6d68a1da80b2344470eabec8ec307c92783d3f50/experiments/support_cross_prime_fresh_bridge_polynomial_veto.js) uses \(f=x^3+5x\) on three disjoint physical colours. It constructs individual exact old four-root lags, two disjoint quartets per old octet, then tests pairwise privacy of the two old octets, \(v_p(t)=v_q(t')=1\), distinct prime names, and the exact equation from four new roots. Including the marked primes, it finds 495,380 valid private bridges across 1,010 old lag names; it checks regular and singular row/column bounds as well as explicitly nonempty exact-zero cases of (2). This finite fixture tests arithmetic, signs of (1), and compatibility of the twenty roots, not an asymptotic excess, a certified choice of spectral winners, or probabilistic equidistribution.


## 5. Arbitrary prime-pair palettes on the same twenty-root statistic

This version gives up the divisor attachment of a **shared** polynomial, in exchange for allowing a different palette for every ordered bank pair. Let \(\Gamma\) be any predeclared set of allowable ordered pairs \((p,q)\). At fixed \((p,q)\), gate \(d_1\bmod p\) to an arbitrary set of at most \(J_0\) residues \(\mathcal D_{p,q}\). Unlike section 1, the palettes need not be evaluations of low-height objects or share any complexity across the bank. Then the fixed \((p,q)\) block of the physical matrix has
\[
                       \|K_{p,q}\|_{2\to2}\le \mathcal L J_0 n^2.           \tag{5}
\]
At the source \((p,t)\), the palette first costs \(\mathcal L J_0 n\) choices for \(d_1\), and \(q\mid t'\) determines \(d_2\equiv-t-d_1\bmod q\) with at most \(\mathcal L n\) choices; then \(t'\) is an exact read. At the target \((q,t')\), the same palette costs \(\mathcal L J_0n\), and \(p\mid t\) determines \(d_2\equiv t'-d_1\bmod p\), also with at most \(\mathcal L n\) choices. Both constraints are from the old marks. None asks that a residue statistically act like a new extra prime.

One can allow a more general intersection: at the source, the palette for \(d_1\bmod p\) may depend on its **own whole physical old octet** and both prime names \(p,q\); independently at the target, its palette for \(d_2\bmod q\) may depend on its own whole old octet and the same names. The source row counts through its own predictor and \(q\mid t'\), ignoring the target predictor; the target column counts through its own predictor and \(p\mid t\), ignoring the source predictor. Averaging each physical cutoff with the actual absolute old ticket fractions is legitimate: at a fixed \(p,t\) normalize the positive absolute weights of its old octets by \(|\lambda_{p,t}|\). In the row bound retain the probability distribution on the source tickets but sum over the normalized opposite ticket law at most one, and vice versa in the column. Any static mask on old ticket pairs, including the private subset, only decreases these nonnegative counts. Mode independence is still required for the later selected-prime lower.

For the pooled conditional means put \(X_p=\|x_{p,\cdot}\|_2\) in the notation of section 2. The paid part is bounded by
\[
   \mathcal L J_0 n^2 \sum_{(p,q)\in\Gamma}X_p X_q
    \ \le\ \mathcal L J_0 n^2\,\|\mathbf1_\Gamma\|_{2\to2}\,v^2 S_0.
\]
Thus the condition is \(J_0\|\mathbf1_\Gamma\|\ll V^4/(\mathcal L n^2)\) with power slack. In particular the entire bank \(\|\mathbf1_\Gamma\|\ll P\) permits \(J_0\le n^{\delta-\beta-c}\) at \(P=n^{1+\beta}\), \(0<\beta<\delta\). If actual prime edges are restricted to a sparse prescribed bank graph, one may instead use its true \(\sqrt{\Delta_L\Delta_R}\) bound. This is a second, genuinely two-prime price distinct from (3): locally it saves two factors of \(n\), but without a shared forecast it does pay the real outer-bank norm. An arbitrary predictor depending on the whole source octet alone does **not** give the target column estimate; it needs either a readable block palette or the opposite own-side predictor.

An immediate special case of section 1 deletes nonunits at both original primes: \(d_1,d_2,d_1-d_2,d_1+d_2\) and the opposite old lag can all be required units on every retained edge. On the \(p\) side use \(D,T-D,2D-T,T\), since \(t=0\bmod p\); use the same proof on the \(q\) side after reversing the exact bridge. The old signed supply still uses the same phase means, normalization, and fresh colour classes. This supplies two unit arithmetic ports, not a narrow-palette hypothesis.

The [extended immutable fixture](https://github.com/Su-long-ai/math/blob/e45b314924f60dbc267ccded52ee53414f3b38ef/experiments/support_cross_prime_fresh_bridge_polynomial_veto.js) has 6,760 genuine bridges passing a nonconstant prime-pair residue choice and 99 passing the two differently read one-side predictors. For the shared block palette the measured largest source/target fibre is \(8/9\) versus the elementary bound \(100\).


## 6. Exact fixed-mode obstruction: the old additive phases are unary

On the full marked vertex labels \(z=(p,t)\) let \(U_a\) have diagonal entries \(e(a_pt/p^{e+d})\). At any one prescribed vector of modes across the bank, the cross-prime weighted matrix with *any static physical edge mask* is exactly \(U_a K U_a^*\), where \(K\) denotes the same bridge counts without this vector of phases. This remains true if the vertices retain whole old octets rather than their sums. For a genuinely rectangular source/target convention it is left and right unitary multiplication. Consequently all adversarial-vector singular values, and every corresponding closed alternating Schatten walk, are independent of how nonprincipal these particular vertex phases are. The phases telescope exactly on a closed walk, even along different prime names. The calibrated lower concerns a distinguished physical vector tied to the original \(\Omega\); it is not disproved by that gauge identity. A phase-sensitive upper must use that vector, rather than a norm which has already discarded it, or a genuinely edge-dependent new relation with separately established signed lower.

There is also no uniform pointwise angular separation from 1. On any retained live \(e=1\) bridge with \(p^d,q^d\) primitive and unit effective quotients \(b,c\), CRT can choose primitive \(a_p,a_q\) with \(a_p b\,q^d-a_q c\,p^d=1\bmod p^dq^d\). The combined bridge phase is then precisely \(e(1/(p^dq^d))\), even on an actual private twenty-root bridge of the fixture. This is a pointwise obstruction only; it does not make those choices the winning numerators of a power-excess band.
