# True affine raw-pair gates at the fifth scale, and the Demeter diagonal obstruction

**Proved partial absolute charge; the unrestricted moment is still open.** Let \(f\in\mathbb Z[x]\) be a fixed cubic, \(A\subset[-M,M]\), \(n=|A|\), \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(T_j=\int|F|^j\), and \(L=\log(3M)\). A fixed affine relation
\[
 \alpha_1 x_1+\alpha_2 x_2+\alpha_3 x_3+\alpha_4 x_4=b
 \qquad(\alpha_i\in\mathbb Z\setminus\{0\})
\]
on any four named actual slots of the original ordered eighth-moment octet, with polynomial-height coefficients, captures at most
\[
                       O_{f,C}(Ln^2\sqrt{T_8}).                       \tag{1}
\]
The four signs are completely arbitrary and need not make a \(2+2\) score split. By the [global new eighth-moment estimate](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md) this is
\(O_{f,C}(L^2 n^5\exp[-c'_f\log(3n)/(\log(3L)\log(3\log(3n)))])\).
At polynomial height this is a subpower smaller than the true fifth scale. It also prices a menu selected by complementary actual slots in the precise sense below; no supply of such a menu is asserted.

## Uniform \(\Lambda(4)\) for actual polynomial rows

Split the four named slots into two fixed pairs, with affine row labels \(\ell\) and \(b-\ell\). On a fixed nonempty integer affine row of two roots, choose an actual base point and write the other points with the primitive integer direction. The coordinate parameter ranges inside \([-2M,2M]\); thus the signed score of the two roots is an integer polynomial in it, with polynomial-height coefficients. A genuine cubic row has weighted \(L^4\) norm \(O_C(L^{1/2})\) times the \(\ell^2\) norm of the input weights. This follows uniformly from the [cubic-image broadcasting proof](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md#2-a-fourth-moment-with-arbitrary-weights): the excluded primes divide the polynomial leading coefficient or its nonzero depressed linear coefficient, whose log product is \(O_C(\log M)\). At dyadic heights larger than a sufficiently large \(O_C(\sqrt{\log M})\) the good primes still contribute \(\gg\lambda^2\) log weight by the fixed-progression PNT. The discarded low heights add only \(O_C(\log M)\|G\|_2^4\) since \(|G|^4\le O_C(\log M)|G|^2\) there under the usual \(\|G\|_2=1\) normalization. The band limit remains polynomial height. For genuine quadratics, completing the square with integer score scaling reduces to squared integer frequencies of polynomial height. Reflect negative square roots, aggregate at most two weights per absolute value and handle zero separately. [Demeter, Theorem 1.1](https://arxiv.org/pdf/2612.12411) gives \(O_C(L^{1/4})\) times the \(\ell^2\) norm. Either bound is at most \(O_C(L^{1/2})\).

There is no genuinely degree-one signed row here. After parameterizing by one of the two physical roots \(x\), the other has affine slope \(q\ne0\). Vanishing of the pair's cubic coefficient forces \(q=\pm1\) with the appropriate signs. For \(q=1\) the opposite-sign difference of translates is quadratic unless the translation is zero, in which case it is constant. For \(q=-1\) the same-sign reflected sum is even about the reflection midpoint and is quadratic or constant. Its constant case is reflection about the unique cubic inflection point. Thus in all cases the degenerate rows impose one of the fixed physical constraints \(x=y\) or \(x+y=2x_{\rm inflection}\). These conditions do not depend on the menu rule or its coefficients, and each is either impossible on integers or has at most one other root for each fixed root. Their union costs \(O(n T_6)\) true octets by fixing the pinned pair and applying Fourier absolute values to the remaining six slots.

## The true row inequality

Let \(X_\ell,Y_{b-\ell}\) be the two actual signed row exponential sums, and \(D(s)\) the genuine signed score distribution of the other four named slots, all with total slot sign as in the original octet. Let \(m_\ell,m'_{b-\ell}\) be row sizes. Dropping degenerate rows first, Cauchy against \(D\), Parseval, and Hölder give a per-row contribution at most
\[
 \|D\|_2\|X_\ell Y_{b-\ell}\|_2
       \le\sqrt{T_8}\,\|X_\ell\|_4\|Y_{b-\ell}\|_4
       \ll_C L\sqrt{T_8}\sqrt{m_\ell m'_{b-\ell}}.
\]
The first equality of norms uses literally the independent other four physical slots and their actual signs. Each pair belongs to only its one physical row, so summing the square roots by Cauchy costs at most \(n^2\). The previously excluded constant rows also obey (1) since \(T_6\le\sqrt{T_4T_8}\ll_f Ln\sqrt{T_8}\).

If a menu of \(K\) affine rules is selected by the complementary **four actual roots** alone, partition their score counts as \(D=\sum_g D_g\), nonnegative. The same proof costs \(\ll L n^2\sum_g\|D_g\|_2\le L n^2\sqrt{K T_8}\). If a rule is instead selected only by the first of the two actual constrained pairs, restrict its first row counts as they are actually assigned; their total over menu items and rows is at most \(n^2\), so the same \(\sqrt K\) follows by Cauchy. A constant-row union still costs only \(O(nT_6)\). Neither claim covers a rule chosen after inspecting all eight roots, or an unbounded menu whose support is only known after the target. A mere modular version of the affine gate is not an exact row.

## Why the naive all-recut Demeter negative kernel cannot work

For squares, Demeter uses a prime-adic inner product of the two literal factors of a **single true chord**, then shows the two four-slot recuts cancel enough factors to give a uniformly negative signed kernel on every nontrivial comparable quadruple, while its diagonals cost logarithmically. The same plan with **four-root** chord-label vectors in the eighth moment cannot retain all those conclusions. If a real PSD inner product for each exact recut level has diagonal \(O((\log M)^C)\), summing the fold-against-itself term costs \(O(n^4(\log M)^C)\). If finitely many recuts were uniformly strictly negative on the whole proper stock, that would bound it at fourth scale. But for \(A=[n]\), \(f=x^3\), true Cauchy gives \(T_8\gg n^5\) and the ordinary full interval upper is \(O(n^5)\). A repeated slot costs at most \(O(nT_6)\ll n^{9/2}\log n\); for each fixed recut, its true common zero partial-score level costs at most \(T_4^2\ll n^4\log^4 n\), with arbitrary slot signs by Fourier absolute values. Thus there are genuinely \(\gg n^5\) ordered octets with eight different roots and nonzero exact score at every one of finitely many such cuts. Any successful extension needs an explicit fifth-scale exceptional stock or roughly an \(n\)-sized diagonal/parameter cost, not unconditional fixed negative sign and bare logarithmic diagonals.

There is also no general four-root two-factor identity of the square kind. For signed coordinates \(z=(z_1,\dots,z_4)\), write the Hadamard readings \(S=z_1+z_2+z_3+z_4\), \(a=z_1+z_2-z_3-z_4\), \(b=z_1-z_2+z_3-z_4\), \(c=z_1-z_2-z_3+z_4\). Then
\[
16\sum_i(z_i^3+\kappa z_i)=S(S^2+3a^2+3b^2+3c^2+16\kappa)+6abc .
\]
The exact ABC factorization occurs when the true raw signed total \(S=0\), a supported row for (1); at arbitrary actual \(S\) the unmoved cubic is not given as two physical multiplicative factors. Pointwise negativity on all genuine recuts is therefore neither supplied by this expansion nor consistent with bare logarithmic diagonals.
