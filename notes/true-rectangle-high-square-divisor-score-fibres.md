# Large true square-root pitches via exact folded-score fibres

This improves the original [large effective square-pitch cut](true-rectangle-large-effective-square-pitch.md) on a longer range of pitches. No short interval of the actual score, actual diagonal difference, or derivative-regularity hypothesis on the square-root factor is required. The gain uses the *fixed genuine exact score* of a folded square, not an upper for the generic fourth mean.

Work with the true folded square \(a,b,c,d\), with old matches \(p\mid b-a,d-c\) and \(q\mid c-a,d-b\), all roots on a common injective nonzero-sign piece in the integral depressed cubic \(f(x)=x^3+kx\). Write
\[
 A=a+d,\quad B=b+c,\quad s=d-a,\quad t=b-c,\quad
 w=A-B\ne0,\quad D=f(a)+f(d)-f(b)-f(c).
\]
The real heights are \(O(M)\), and \(s,t\ne0\). The genuine \(q\)-derivatives at \(b,c\) are distinct, so \(q\nmid B\) (and \(A\equiv B\bmod q\)). As in the original cut, keep a true actual mark
\[
                   \rho\ge G,\quad \rho\mid s,\quad
                   B=m\rho^2,\qquad 0<|m|\ll K=1+M/G^2 .
\]
There is no prescribed \(m\)-menu besides this physical bound. Set \(\Phi_k(X)=X^3+4kX\). The exact center norm is
\[
 N=4D-\Phi_k(A)+\Phi_k(B)=3A s^2-3B t^2 .
\]
Work first at \(N\ne0\). The full \(N=0\) sector was [already removed at the fourth scale](true-rectangle-diagonal-center-norm-and-gcd.md#1-the-full-true-homogeneous-norm-sector), without square-pitch or coefficient assumptions.

Let \(H_{p,q,i,j}(D)\) count the true marked first squares at that exact score in the named old \(p\)-row pair \(i,j\). One may count every allowed \(\rho\) as a mark. We prove, outside at most two discriminant-zero score values,
\[
 \boxed{\ \sum_{p,q,i,j,D} H_{p,q,i,j}(D)^2
 \ll_{f,\eta}M^\eta\,\frac{n^3\sqrt M}{P Q}\,K^{3/2}
 \begin{cases}
     1+K/Q,& k\ne0\ \text{fixed},\\[2pt]
     1+M^{1/6}K^{5/6}/Q,&\text{uniform polynomial-height } k .
 \end{cases}\ }                                                    \tag{1}
\]
The second line includes pure cubes. The bounded-height root support and \(k\) must give polynomial true score height for its uniform implied constant. Fixed \(k\ne0\) gets the first line, which also allows polynomial-height \(D\).

## 1. The fixed-D square-root split is subpower

Fix the named actual bank and \(D\). By the square mark the **actual** \(A\) satisfies
\[
                     \Phi_k(A)\equiv4D\pmod{\rho^2},
                     \qquad A\equiv B\pmod q .                     \tag{2}
\]
In fact \(\Phi_k(B)\) and both square terms in the displayed formula for \(N\) are multiples of \(\rho^2\). Since \(q\nmid B\), the \(q\)-modulus in (2) is coprime to \(\rho\).

Let \(\Delta(D)=\operatorname{disc}(X^3+4kX-4D)\ne0\); this has fixed polynomial height. Split \(\rho=uv\) with \(u\) supported entirely on primes dividing \(\Delta(D)\), taking each such full prime-power from \(\rho\). There are \(M^{o(1)}\) choices of \(u\) at a fixed \(D\), even allowing unbounded exponents at those primes. For clarity, for any fixed \(0<\epsilon<1\), the number of such \(u\) up to a fixed multiple of \(M^{1/2}\) is at most
\[
 (C M^{1/2})^\epsilon\prod_{\ell\mid\Delta(D)}(1-\ell^{-\epsilon})^{-1}
       =O_\epsilon(M^{\epsilon/2+o(1)}).
\]
The product has logarithm \(O_\epsilon((\log M)^{1-\epsilon})\): there are \(O(\log M)\) distinct primes and their increasing enumeration is at least \(j+1\). This is essential; choosing all bad prime exponents independently without a product cutoff is unnecessary.

On \(v^2\), all roots in (2) are simple, so there are at most \(3^{\omega(v)}\) residue classes modulo \(v^2\) by elementary Hensel lifting. On the bad part \(u\), the equation is a union of divisor-many classes of pitch at least \(u^{2/3}\), uniformly. Indeed for \(\ell^e\Vert u\), factor the monic cubic over \(\overline{\mathbb Q}_\ell\), with roots \(\alpha_1,\alpha_2,\alpha_3\). For any integer \(x\) satisfying (2) locally, \(\sum_i v_\ell(x-\alpha_i)\ge2e\). At least one of the three distances has valuation \(\ge2e/3\). Two integers assigned to the same root in this way therefore agree modulo \(\ell^{\lceil2e/3\rceil}\), by the ultrametric inequality.

If \(k\ne0\) is fixed, this pitch improves to \(\gg_k u\). Put \(c_\ell=v_\ell(3)+\tfrac12v_\ell(4k)\), zero off the fixed primes dividing \(6k\). Some distance \(v_\ell(x-\alpha_i)\le c_\ell\): otherwise \(\sum_i\alpha_i=0\) would give \(v_\ell(x)>c_\ell-v_\ell(3)\), hence each root would have valuation \(>v_\ell(4k)/2\), contrary to \(\sum_{i<j}\alpha_i\alpha_j=4k\). The other two distances then give at least one \(\ge e-c_\ell/2\). The same ultrametric argument gives at most three classes modulo \(\ell^{\max(0,\lceil e-c_\ell/2\rceil)}\). The product of the losses relative to \(u\) involves only the fixed primes of \(6k\), and is bounded in terms of \(k\).

Combining actual congruences, the \(A\)-candidates at fixed \((m,u,v)\) lie in divisor-many classes of common pitch \(\gg q u^\gamma v^2\), where \(\gamma=1\) in the fixed nonzero case and \(2/3\) uniformly. The physical \(A\)-range has length \(O(M)\), and \(\rho=uv\ge G\), so there are
\[
                O\!\left(M^\eta[1+K u^{2-\gamma}/Q]\right)        \tag{3}
\]
possible \(A\)'s. This holds for a varying center and does not require \(|B|\asymp M\).

## 2. A sharper exact fibre and the total marked mass

With \(m,u\) fixed, the number of positive \(v\)'s is \(O(\sqrt{M/|m|}/u)\), from \(|B|=|m|u^2v^2\ll M\). For each resulting \(A,B,D\), the nonzero norm \(3A s^2-3B t^2=N\) counts divisor-many true centers (also in the split case). These specify all four actual roots before checking their membership. Thus for the whole fixed bank and score,
\[
 H_{p,q,i,j}(D)
 \ll M^\eta \sum_{1\le |m|\ll K}
         \sqrt{M/|m|}
             \max_{1\le u\ll\sqrt{M/|m|}}
               \left(\frac1u+\frac{K u^{1-\gamma}}Q\right).
\]
The subpower number of allowed bad \(u\)'s has already been absorbed. This gives
\[
 H_{p,q,i,j}(D)\ll M^\eta\sqrt{M K}
 \begin{cases}
   1+K/Q,&\gamma=1,\\
   1+M^{1/6}K^{5/6}/Q,&\gamma=2/3.
 \end{cases}                                                    \tag{4}
\]
In the second line sum \(|m|^{-2/3}\) for the extra term, using \(u^{1/3}\ll(M/|m|)^{1/6}\). It is not valid simply to insist on a unit derivative at \(\rho\), whose bad part was not trimmed from the original records.

For the total true marked mass, expose just the ordered positive diagonal \(a,d\). Its actual gap \(s\ne0\) determines the possible \(\rho\)'s up to divisors, and there are \(O(K)\) choices of \(m\). This fixes \(B\) and the nonzero integer \(w=A-B\), which supplies **both** original prime labels by divisors. Now the one real \(p q\)-cell of \(b\) is determined (\(b\equiv a\bmod p\), \(b\equiv d\bmod q\)); the true light cap bounds its possible actual roots by \(M^\eta n/(P Q)\). Its other endpoint is \(c=B-b\). Consequently
\[
               \sum_{p,q,i,j,D} H_{p,q,i,j}(D)
                      \ll M^\eta K n^3/(P Q).                    \tag{5}
\]
Multiplying (4) and (5) proves (1). No new \(P\) or \(Q\) label factor is assigned after seeing the actual nonzero \(w\).

The at most two \(\Delta(D)=0\) values for fixed \(k\) are already cheap, at their full height. At a fixed score each original folded-square coefficient is \(O(M^\eta W)\), by exposing one nonzero native edge and completing the other exact binary score. Summing its square over the \(O(P^3Q)\) actual banks gives \(O(M^\eta n^4/(P Q))\) for these finitely many \(D\)'s. If needed \(D=0\) is counted in the same way. The separate \(w=0\) parallelogram cut remains separate.

## 3. Quantitative relative fourth removal

Compare to the [true fourth benchmark](large-q-row-bank-fourth-benchmark.md)
\[
 B_4=n^{6+2\delta}/(P^5Q^4),\qquad
 M\asymp n^2,\quad P=n^a,\quad Q=n^{1/2+\beta}.
\]
A marked first square followed by the original independent second square at the same real score costs at most \(\sqrt{S\mathcal E_4}\), where \(S\) is the left side of (1) and \(\mathcal E_4\) is the actual scalar fourth mean. This is coefficient Cauchy at the original exact integer \(D\), with no quotient or modular replacement.

There is also an **absolute \(L^1\) transport** on the positive folded expansion, so this cut can be used after an arbitrary adaptive \(q,\alpha\) mask. At each named bank write \(C=|G|^2\) for its original two-chord folded polynomial and let \(H\) be the sum of the genuinely marked folded terms (choose one mark per square, not all eligible \(\rho\)'s when subtracting it). The Fourier coefficient of \(H\) is indexed by the same actual signed score \(D\) and is nonnegative, so its \(L^2\) norm is bounded by the marked count used for (1). The available score-congruence enlargement may include additional squares not formed by the two old ordinary matches; those squares are simply not in \(H\). Summing over the disjoint named bank--phase spaces gives
\[
 \sum_{\rm banks}\big\||C|^2-|C-H|^2\big\|_1
       \le 2\sqrt{S\mathcal E_4}+S,
 \qquad S=\sum_{\rm banks}\|H\|_2^2.
\]
Indeed pointwise the absolute difference is at most \(2|C||H|+|H|^2\). The earlier homogeneous sector also has small \(S\): its total true mass is \(O(M^\eta n^2)\) and each exact bank-score coefficient is \(O(M^\eta W)\), giving \(O(M^\eta n^4/(P^2Q))\). Together with the finitely many discriminant-zero scores this shows the \(L^1\) removal is power-small relative to a record \(\mathcal E_4\ge B_4\) whenever the indicated bounds for \(S\) are power-small relative to \(B_4\). By the [separate aggregate repeated-alias estimate](large-q-signed-adaptive-prime-dominance.md#2-repeated-alias-errors-are-small-in-aggregate-l1), the signed distinct-alias expression may be compared to this trimmed positive expansion on the same adaptive mask. This does not identify the removed true root tuples with a pointwise signed alias subfamily, and does not use a transported score divided by \(p\), \(q\), or \(\rho\).

Writing \(K=n^\kappa\) and taking \(K\ll Q\), the fixed nonzero \(k\) case permits
\[
              \tfrac32\kappa+4a+3\beta<\tfrac12+2\delta .
\]
The uniform case permits that inequality and the second
\[
              \tfrac73\kappa+4a+2\beta<\tfrac23+2\delta .
\]
Choose strict margins against \(M^\eta\). Thus for small parameters the cutoff is close to \(K=n^{1/3}\) for fixed nonzero \(k\), or \(n^{2/7}\) for pure cubes and uniformly polynomial-height \(k\). Equivalently the actual square-root factor may be as low as near \(n^{5/6}\) or near \(n^{6/7}\), respectively, rather than almost \(n\). This extends the high-\(\rho\) sector; it does not force such a factor in arbitrary true folded squares.

A small check that the bad-prime allowance is real: with \((p,q,\rho)=(7,11,5)\), the native square \((a,b,c,d)=(370,258,117,390)\) for \(k=0\) has \(D=91196875\), and \((375,319,56,385)\) for \(k=-75\) has \(D=77134750\). In both cases all true matches have depth one, the native \(q\)-derivatives are distinct units, \(w,N\) are nonzero, and \(5\mid\Phi_k'(A)\). These are single-square arithmetic checks, not high-energy constructions.

[Exact finite regression](../experiments/true_rectangle_high_square_divisor_fibre_checks.py) checks local enforced pitches for 285 cases, a mixed good/bad CRT modulus, and both real marked fixtures.
