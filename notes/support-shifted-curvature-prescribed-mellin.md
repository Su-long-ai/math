# A prescribed auxiliary Mellin character on the unchanged original positive source

Use the actual shifted-curvature one-key source of [797c789f and its arbitrarily small-\(q\) rival-mask extension](https://github.com/Su-long-ai/math/blob/193f2c75f7da110e2664322e20434b81aa0518a9/notes/support-one-tag-shifted-double-modes.md), on the same old \((p,t)\) rosters, full padded weights, and integer eight-root records. The additional tests below retain the full positive exponent for any sufficiently small fixed auxiliary \(q\asymp n^\sigma,\ 0<\sigma<\delta\). They do not require the ordinary defects of the two true rows to agree, and add no bin key. In each surviving \((p,t,q,\Lambda)\) bin of original regular edge mass \(W\), for **any prescribed** multiplicative character \(\chi\) of the actual field, there are \(\xi\ne0,\eta,\mu,\mu'\in\mathbb F_q\) with
\[
 \left|\sum_{E,F} w(E,F)e_q\!\big(\xi H+\eta(j+r)+\mu m+\mu' m'\big)
        \chi(V)\right|\gg W/q^2.                                      \tag{1}
\]
In particular one can fix a primitive field character before looking at any of the bins at each \(q\). With the extra unary screen of the [same-bin mixed fourth](https://github.com/Su-long-ai/math/blob/873759711d4c133bc54c29bcf9a72224cfbd6428/notes/support-shifted-curvature-literal-mixed-fourth.md), the selected primitive mode cannot be an exact separated gauge on any dense actual subgraph of a retained dense bin. The field is still the small true auxiliary one, not the original larger signed conductor. The lower need not reach the scale of the averaged operator upper.

## 1. A complete exact arbitrary-curve cut for \((m,K)\)

Keep notation \(f(x)=x^3+\kappa x\), fixed shift \(a\ne0\), directed original row \(E=(e,i)\), exact gaps \(j=e_+-e_-,\,k=i_+-i_-\), \(t=G-I\ne0\), \(m=j-k\), and shifted tag \(K=G/(j-a)^2\) with \(G=g(e), I=g(i)\). Chords and gaps are nonzero, \(j\ne a\). Fix a genuine exact nonzero level \(t\). For every given plane curve \(\Gamma(m,K)=0\) of bounded degree and polynomial rational coefficient height, at most \(\mathcal L_D n\) actual rows lie on it. All constants may depend on the fixed degree and fixed height exponent, and \(\mathcal L=M^{o(1)}\).

Clear coefficients and consider irreducible rational factors separately. Discard the axis \(K=0\), which contains no retained row. Thus \(C_0(m)=\Gamma(m,0)\) is a nonzero polynomial; constant components cause no difficulty. Denote the actual lower head by \(u=i_+\), and write
\[
 I_u(k)=f(u)-f(u-k)=k^3-3u k^2+(3u^2+\kappa)k,\quad
 G_u(k)=t+I_u(k).
\]
For \(K=A/B\) reduced, \(A\mid G_u(k)\) and \(A\mid C_0(m)\), respectively by \(BG=A(j-a)^2\) and by evaluating the cleared curve. Also \(j\mid G\), hence \(j\mid a^2 A\). Reducing \(k=j-m\) modulo the nonzero exact \(j\) gives
\[
             j\mid a^2 G_u(-m),\qquad j\mid a^2 C_0(m).               \tag{2}
\]
Therefore \(j\) divides the fixed resultant in \(m\) of \(a^2 G_u(-m)\) and \(a^2 C_0(m)\). This resultant is nonzero away from \(O_D(1)\) true lower heads \(u\): a fixed root \(m_0\) of \(C_0\) either is zero, when \(G_u(0)=t\ne0\), or gives a genuine quadratic in \(u\) with leading coefficient \(-3m_0\). The resultant has polynomial height uniformly in the actual \(u\), giving divisor-many possible exact \(j\)'s. Every exceptional lower head has at most \(n\) actual mates, then the exact \(t\) reads the upper score at divisor cost.

For each remaining \((u,j)\), substitute \(K=G_u(j-m)/(j-a)^2\) into the curve. Unless this is an identity in \(m\), it has only \(O_D(1)\) roots; the lower chord is known and both scores are exact. If it is an identity, irreducibility makes \(\Gamma\) the graph of this very polynomial. Its coefficients of \(m^3,m^2\) are \(-1/(j-a)^2\) and \(3(j-u)/(j-a)^2\); they allow at most two integral \((j,u)\), paid by choosing a lower mate and the exact other score, as above. This also covers vertical and horizontal irreducible factors, without a hidden genus or nonsingularity assumption. A native signed lower-gap projection \(k\mapsto-k\) preserves the prior bounded-degree exact gap-curve thinness by relabelling that coordinate.

For comparison the apparent resonance \((m-a)^2K=t\), which would make an upper-head resultant special, in fact has only \(\mathcal L\) true rows directly: write \(j-a=d u_0,\ m-a=d v_0,\ (u_0,v_0)=1\), so \(G=(t/v_0^2)u_0^2\), \(v_0^2\mid t\). Since \(j\mid G\) and \(\gcd(j,u_0)\mid a\), \(j\mid a^2 t/v_0^2\). After these divisor choices \(d\mid j-a\), then the two exact scores and actual pairs follow. This optional check shows there is no unaffordable resonant carrier hidden in (2).

## 2. Remove two genuine aliases, keeping the original prime-bank refund

Before the one-key Cauchy on \(K\bmod q\), include the native comparisons \((m,K)\) vs \((m,K)\) and \((k,K)\) vs \((-k,K)\) in the finite fixed-roster rival list of §4 of the source. The two possible-role orders are included. Only compare actual old \((p,t)\)-roster members whose exact shifted tags differ (the exact tag diagonal is already paid separately). For each first vertex and each rival opposite vertex, the names \(q\) attach to the single nonzero shifted tag difference, so the full bank-sum of rivals is \(\mathcal L U\). This gives the same valid pre-pair cap \(D_0=\mathcal L U/n^\sigma\) by Markov; enforcing two more tests only changes the allowed generous pre-pair constant. No new positivity is applied after the edge deletions.

Apply the [exact two-projection neighbour inverse](https://github.com/Su-long-ai/math/blob/f74ff097c69ce8eab7b2b23ff5aa22e5bd331649/notes/support-first-order-gap-alias-and-three-additive-poles.md) in the actual roster formulation of §4 of the small-bank source. Its bounded-degree exact curve hypotheses are §1 above and the previously verified \((k,K)\) curve cut; each exact projected point has divisor-many lifts from its exact \(K\), and every coordinate has polynomial rational height. Hence each added bad marked comparison costs a fixed power fraction in the same natural positive scale \(\rho^2U\gg n^{o(1)}\max(D_0,n)\) (the exact-invariant equality, \(K(E)=K(F)\), already costs \(\mathcal L Q n^4\) globally). We retain the full-exponent original marked edge mass without either native alias:
\[
                  m\ne m',\qquad k\ne -s \pmod q .
\]
All original local gates, rank-three square-root predicate, true role orientations, integer \(t\), caps and actual weight scaling are unchanged.

## 3. The genuine one-slice additive map is a Möbius injection

At the auxiliary prime, \(G=\Lambda(j-a)^2,\ G'=\Lambda(r-a)^2\). In the original order use its literal horizontal additive word (the removed vertical part of the full word is an explicit unary gauge). Set \(S=j+r,\ k=j-m,\ s=r-m'\). The exact native identity on the original regular edge is
\[
 H=\Lambda(S-2a)\:
   \frac{(2S-m-m')j-S^2+m'S}{\,2j-S-m+m'\,}.                      \tag{3}
\]
The numerator follows immediately from \(jk-rs\); the denominator is \(k-s\). The determinant of the two affine polynomials in \(j\) is \((m-m')(m+m'-S)\). By §2 and \(S-m-m'=k+s\), it is nonzero. The old unit gates \(G-G'\ne0,\ j-r\ne0\) already give \(S\ne 2a\). Thus for fixed \((m,m',S)\) the literal \(H\) is **injective** in \(j\). This is a statement about the horizontal word in (3); blindly adding the vertical term to the rational map might spoil injectivity. The full-word version of (1) instead uses the exact compensating separate unary gauges.

The original raw midpoint rank/signed palette argument already gives at most \(q/8+O(\sqrt q)\) native \(j\)'s per slice and a unique native \(V_j\in\mathbb F_q^\times\) at each such \(j\). Pool the old genuine nonnegative weights of its integer lifts as \(b_j\). Regardless of the fixed \(\chi\), additive Parseval now reads
\[
       \mathbb E_{\xi}\Big|\sum_j b_j\,\chi(V_j)e_q(\xi H_j)\Big|^2
       =\sum_j b_j^2.
\]
Indeed this uses only \(|\chi(V_j)|=1\) and (3), not any independence of the Mellin and additive phases. At \(\xi=0\), or at any prescribed \(\xi\), the contribution to this normalized second moment is \(\le (1/8+O(q^{-1/2}))\sum_j b_j^2\) by Cauchy in the supported \(j\)'s. In fact the result survives excluding any at most seven \(\xi\)'s in total, including \(0\), for large \(q\). Parseval in \((\mu,\mu',\eta)\) then adds these slice energies; there are at most \(q^4\) joint \((m,m',S,j)\) entries, so their squared norm is \(\ge W^2/q^4\). This proves (1) with the same old weights and three legal separate linear gauges. No Mellin averaging or lower bound for prescribed nonprincipal additive frequency is used.

For a truly Haar-total comparison on these very same bins, [87375971](https://github.com/Su-long-ai/math/blob/873759711d4c133bc54c29bcf9a72224cfbd6428/notes/support-shifted-curvature-literal-mixed-fourth.md) uses only the maximum actual upper-gap clone multiplicity \(B\). The small-bank source already pays the global \((K,j)\) clone second moment, so at negligible full-scale cost it removes bins with \(B/m_{\rm bin}\) not power-small. A prescribed primitive \(\chi\) has \(h=|\ker\chi|=1\), thus (2) of that note makes the phase in (1) provably non-gauge on every dense actual subgraph (under its additional single-row screen). This resolves the *exact gauge* and fixed-\(\chi\) issues on the auxiliary field, not the magnitude mismatch: an order \(W/q^2\) lower is compatible with the current Haar power-saving upper there, and gives no common signed mode at the old native conductor.

[Finite actual regression and algebra checks](../experiments/support-shifted-curvature-prescribed-mellin.js). The original eight positive roots and old \(p=30029\) are retained, with \(q=137\), \(H=26,V=52\) and \(m\ne m',k\ne -s\bmod q\). Independent finite slices check precisely when (3) is injective, and test the resultant congruences without assuming that generic finite-field kinematics are original integer weights.
