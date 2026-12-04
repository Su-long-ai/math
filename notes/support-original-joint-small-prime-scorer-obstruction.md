# The same true small-prime ordinary and curvature scorers do not select a fixed signed checkerboard mode

This is a genuine joint positive extraction on the original raw-root rows, and a limited obstruction to converting it to a prescribed signed Fourier mode. It is not a new main proof or a claim about the earlier large-prime native sampler. Throughout, \(f(x)=x^3+\kappa x\) is fixed (the same changes of variables as in the preceding notes are allowed) on an injective positive integral tail, \(A\subset[1,M]\), \(n=|A|\), \(M\le n^C\), and \(\mathcal L=M^{o(1)}\) absorbs divisor and logarithmic losses.

## 1. Both scorers from one actual Parseval extraction

For a real measurable level band \(B\), suppose \(|F(\alpha)|\asymp\lambda n\) there, where \(F=\sum_{x\in A}e(\alpha f(x))\), and that
\[
T_B=|B|\lambda^8 n^8\ge n^{5+\delta-o(1)}.
\]
Use a bank of primes \(q\asymp Q_0=n^\sigma\), \(0<2\sigma<\delta\), \(0<\sigma<1\), and assume \(\lambda^4 Q_0\ge n^\eta\) for some fixed \(\eta>0\). This last amplitude condition is necessary for the following proof, not a consequence of scalar excess in all bands. Write an actual chord \(e=(x,y)\) with gap \(j=x-y\ne0\), score \(G=f(x)-f(y)\), and \(K(e)=Q(x,y)/j\), where \(Q(x,y)=x^2+xy+y^2+\kappa\). For an actual row \(E=(e,i)\) of two ordered chords put \(t=G-I\), \(k=\operatorname{gap}(i)\).

The following pairs of actual rows have total unweighted incidence at least \(T_B/(\mathcal LQ_0^2)\), where each retained prime is carried outside the final square:
\[
 \begin{split}
 E=(e,i),\quad F=(c,d),\qquad&G-I=H-J=t\ \text{as integers},\\
 j=k\ne0,\quad r=s\ne0,\qquad&
 \Lambda=K(e)+K(i)=K(c)+K(d)\ne0\pmod q,\quad q\nmid t.       \tag{1}
 \end{split}
\]
Here \(r,s\) are the target chord gaps. All eight integer roots may be required distinct, and both \(j-k,r-s\) may be required nonzero as integers. No assumption that a mod-\(q\) residue is injective in the whole of \(A\) is used. This conclusion does **not** retain a second older native-prime tag on all the records with the same lower, and does **not** promise \(j\ne\pm r\bmod q\).

Here is the proof with the reading order explicit.

* For each \(x\) a chord can use at least a fixed positive proportion of the primes at both its endpoints with \(n_q(x),n_q(y)\le\mathcal L n/Q_0\), where \(n_q(x)=|\{z\in A:z=x\bmod q\}|\). Indeed, summing \(n_q(x)-1\) over the bank attaches each prime to a fixed nonzero \(z-x\), giving \(O_C(n)\); take a suitable large logarithmic cap and then combine the two exclusions. Remove primes dividing \(xy(x-y)(x+y)\) (and any fixed harmless constants). These remove only \(O_C(1)\) more names per nonzero true chord. If zero raw roots occur on another tail, first drop them.
* At each \(q\) independently choose a sign from each nonzero pair \(\{a,-a\}\) of residues; require both endpoints of each chord to be chosen. The previous mask ensures the two sign-pairs are different, so the latter filter is \(1/4\). By an independent thinning per \((q,e)\) the total expected multiplicity of every true chord over the bank is the same fixed constant times the bank size. No signed weights have been fabricated.
* Let \(C_{q,j}=\sum_{\operatorname{gap}(e)=j\bmod q}e(\alpha g(e))\) over the surviving true chords. Then \(W_q=\sum_j|C_{q,j}|^2\) has nonnegative integer Fourier coefficients counting actual rows with \(j=k\bmod q\). Cauchy in \(j\) and in the prime bank, then Jensen over the masks, gives
\[
 \mathbb E\sum_q W_q\gg\mathcal L^{-1}(|F|^2-n)^2
              \gg\mathcal L^{-1}\lambda^4 n^4\quad(\alpha\in B).
\]
Use that \(|F|^2-n\gg\lambda^2 n^2\) by the amplitude condition.
* Delete rows with \(q\mid t\) or \(\Lambda=0\bmod q\) at this stage, before taking a Parseval square. For fixed \(e\), fixed gap \(k=j\), either discarded condition determines \(Q(i)\bmod q\): it is \(Q(e)\) or \(-Q(e)\), respectively. The identity \(4Q=(x-y)^2+3(x+y)^2+4\kappa\) gives at most two pairs of raw residues for \(i\). Thus at most \(\mathcal L n^4/q^2\) rows per prime are deleted and the pointwise error is at most \(\mathcal L n^4/Q_0\), negligible here. This argument also pays \(t=0\). The sign mask is not needed for this upper, but is legal and useful for following the actual raw cells.
* Integrate over \(B\) and freeze one realization of the masks. Cauchy on \(B\) and ordinary Parseval give \(\sum_t(\sum_q R_{q,t})^2\gg T_B/\mathcal L\), where the retained coefficients \(R_{q,t}\) are nonnegative, come from the very same surviving chords, and count exact integer \(t\). Keep the same \(q\) across the two rows by Cauchy at cost \(\ll Q_0\), then split each \((q,t)\) by its actual \(\Lambda\) at cost \(\ll Q_0\). This proves (1).
* In a nonzero exact \(t\) row with \(j=k\) as integers, the identity \(4t=3j(m_i+m_e)(m_e-m_i)\), with \(m_e,m_i\) raw midpoints, gives \(\mathcal L\) lifts at that \(t\). There are at most \(n^3\) such rows before choosing \(t\). If both rows are of this kind, their total marked cost is \(\mathcal L Q_0 n^3\); if only one is, \(q\) attaches to the other's actual nonzero difference, and the cost is \(\mathcal L n^4\). After removing these, every mark attaches to an actual nonzero gap difference. Any one raw alias across or within rows costs \(\mathcal L n^5\): opposite signs cancel to the ternary energy and leave one free root; equal signs are bounded by \(n\int|F|^6\) using \(|\sum_xe(2\alpha f(x))|\le n\). The ternary energy is at most \(\mathcal L n^4\) by fixing one root and using the nonzero binary sum divisor bound (all positive-tail scores can be chosen positive). All these losses are below the lower at \(2\sigma<\delta\).

Neither \(q\mid t\) nor \(\Lambda=0\) is a free legitimate case of the same lower without the pre-Parseval deletion. In particular, at \(q\mid t\) without the deletion, (1)'s remaining equalities force the four actual curvatures equal, so both horizontal curvature numerators below are zero. See the integer regression.

## 2. Exact structure of the joint regular field cell

On the cell (1), add \(j-r,j+r\ne0\bmod q\). This is a conditional identity, not another positive extraction. Use the literal four-edge additive word and multiplicative ratio of the [same oriented phase notes](https://github.com/Su-long-ai/math/blob/main/notes/original-two-phase-poles-or-square-matching-product.md). When using the auxiliary small prime here, the vertical terms of the additive word need not be \(q\)-integral; remove the two actual row and column additive gauges over the rationals *before* computing the horizontal term. The resulting values are
\[
 \begin{split}
 \mathfrak H_{\rm hor}
   &=(G-H)\left(\frac r{j-r}+\frac k{k-s}\right)
      =\frac{\Lambda}{2}(j+r)^2 \pmod q,\\
 N(e,c)&=jQ(c)-rQ(e)=\frac{t(j^2-r^2)}{2jr}\pmod q,\qquad
 N(i,d)=-N(e,c)\pmod q.
 \end{split}                                                     \tag{2}
\]
Indeed \(K=G/j^2\) and (1) gives \(2G=\Lambda j^2+t,\,2I=\Lambda j^2-t\), and similarly at \(r\). Thus the quadratic character of the product of the two moving horizontal curvature factors is the **constant** \(\chi_2(-1)\), not an independently varying phase. Conversely this does not gauge-cancel the full checkerboard: the head-score and secant factors still appear. In the old convention the literal word is
\[
 V=\frac{\phi(e,c)\phi(i,d)}{\phi(e,i)\phi(c,d)},\qquad
 \phi((x,y),(u,v))=\frac{(f(u)-f(x))\,N((x,y),(u,v))}
 {(u-x)Q(v,y)-(v-y)Q(u,x)} .
\]
All displayed statements about \(V\bmod q\) require its factors to be units in the chart being tested.

The runnable regression gives two fully real positive cube examples, all the original exact row scores equal within each example, all physical endpoints private, and all their raw and cubic scores separately signed-injective at another true prime \(p\mid t\). At \(q=17\) the \(2\times2\) example has \(\Lambda=10,j=1,r=3\) and \(\mathfrak H_{\rm hor}=12\) on every cell, whereas the full \(\chi_2(V)\) table is \((-,-;- ,+)\). The quadratic signs are not row/column gauge equivalent to a constant table.

The \(3\times2\) example has \(t=-929845\), old \(p=857\), \(\Lambda=10,j=1,r=7\), and \(\mathfrak H_{\rm hor}=14\) on every cell. The full sign table is
\[
      \begin{pmatrix} +1&+1\\-1&-1\\+1&-1\end{pmatrix}.
\]
Its signs are not rank one, but they sum to zero with uniform true bank weights. To realize those equal weights, include the eight extra actual positive roots specified in the script; they preserve global signed raw and cubic score injection at \(p\), and all five true chord banks modulo \(p\) have exactly three ordered entries. Hence with these native equal pads, the product-weight quadratic mean is exactly zero for **every additive harmonic** at \(q\). This is an exact finite structural obstruction to a prescribed quadratic-mode lower, even when the full phase is not gauge. It is not a vanishing theorem about all Mellin characters, a statement about coefficients at \(p\), or a lower/upper at asymptotic hard-dyad scale.

## 3. Optional same-cell deep normalization

The following is a separate identity, not a deeper positive source. Impose (1) modulo \(q^a\), \(q\ge5\), and in a clone cell take \(w=v_q(j-r)<a\), \(w\ge1\), with corresponding actual raw roots equal modulo \(q\) (not reflected). Write \(m=x+y\) for the first source midpoint and \(l=z+w_0\) for the second; \(w_0\) here is the second root, not the valuation. If \(q\nmid t,j,m,l\), then
\[
 m^2=(2j\Lambda-j^2-4\kappa+2t/j)/3,\qquad
 l^2=(2j\Lambda-j^2-4\kappa-2t/j)/3\pmod {q^a}.
\]
The true matched first heads differ modulo \(q^{w+1}\) by \(x'(r-j)\), where \(x'=(1+(\Lambda-j-t/j^2)/(3m))/2\); the second heads obey the same formula with \(t\) replaced by \(-t\), \(m\) by \(l\). These are Hensel differences on the actual shared square-root branches. If the indicated head derivatives and both \(f'\) values are units and \(t\ne\pm j^3\bmod q\), the secant denominator divided by \(j-r\) tends to \(-j^2-t/j\) on the first chord and to \(-j^2+t/j\) on the second. For example on the first chord this derivative of the denominator with respect to \(r-j\) is \(x'f'(y)-y'f'(x)=j^2+t/j\), with \(y'=x'-1\). The corresponding \(N\) ratios are \(t/j,-t/j\), directly from (2). Hence the primitive horizontal product has the form
\[
 \frac{\phi(e,c)\phi(i,d)}{q^{2w}}
       \equiv \gamma_{\rm cell}\left(\frac{j-r}{q^w}\right)^2
                                                  \pmod q,
 \qquad \gamma_{\rm cell}\ne0,
\]
and its quadratic character is constant on the fixed mod-\(q\) branch. The true vertical factors, if units, are row/column gauges. This says nothing about deep opposite sign branches or higher multiplicative characters.

The unrestricted original signed transfer is still open. A real route would have to reach (i) a favorable primitive mode on an entire original same-weight roster, or (ii) an actual weighted mass of joint field-cell collisions off the exact repeated-record/gauge diagonals. The positive Cauchy extraction above and non-gauge \(2\times 2\) subboxes alone do not give either one.

[Exact BigInt regression](../experiments/check_support_joint_small_prime_scorer_obstruction.js) checks both native weighted examples, the forced-zero branch if \(q\mid t\), and the deep same-cell formula.
