# Rank-two cubic excess cannot have large score tilt on a short enough real raw tail

**The unrestricted eighth moment is OPEN.** This proves a new upper beyond the rank-two \(2/5\) and raw-projection bounds on some genuine coefficient/height windows. It is not an induction to all ranks or an unconditional \(W^{1/3}\) estimate for all balanced rank-two boxes.

Let \(f\in\mathbb Z[X]\) be a fixed cubic, \(A\subset[N,N+H]\cap\mathbb Z\), \(1\le H\le N\), and \(m=|A|\). Work on a one-sign raw tail of height \(N\) (negative tail by reflection); bounded \(N\) is harmless. For each root select one actual coordinate vector
\[
     f(x)=a_0+b\,u(x)+c\,v(x),\qquad 0\le u(x)<U,\quad 0\le v(x)<V .
\]
The coefficients and offsets are arbitrary integers; no properness is needed. Put \(W=UV\), \(S=\max(U,V)\), \(M\ge N+H\), and use \(L=M^{o(1)}\) in the usual notation of a bound with every positive \(M^\epsilon\) loss. Define the **physical**, not primitive-normalized, tilt
\[
                      K=\max\{|c|/U,\ |b|/V\}.
\]
A zero generator may be removed and is already rank one. Otherwise,
\[
 \boxed{\displaystyle
        m\ll_{f,\epsilon} M^\epsilon
              \max\{W^{1/3},\ \sqrt H,\ H(N/K)^{1/3}\}.}             \tag{1}
\]
In fact \(W^{1/3}\) on this right side may be replaced by \(S^{1/3}\), using the same proof. The additive-projection comparison below uses the displayed, deliberately weaker form for clarity.

## 1. On a local raw cluster, many different short gaps have one common coordinate direction

First work in a subinterval of the raw tail with length \(H_0\in[1,H]\) and \(m_0\) chosen roots. Suppose \(m_0^2\gg L H_0\); let \(R=\lceil4H_0/m_0\rceil\). At least a fixed fraction of the **actual adjacent** raw edges have positive integer gap \(h\le R\), by summing their gaps. For one such edge write
\[
  w_h(x)=(u(x+h)-u(x),\,v(x+h)-v(x)),\qquad
  d_h(x)=f(x+h)-f(x).
\]
On the real tail,
\[
   |d_h'(x)|\asymp_f Nh,\qquad
   |d_h(x)-d_h(y)|\ll_f NH_0 h
\]
for \(x,y\) in the subinterval, with the fixed derivative sign once \(N\) is sufficiently large. The latter is a diameter of actual score differences for one fixed gap, not the larger absolute \(O_f(N^2h)\) magnitude.

Consider all actual vectors \(w_h(x)-w_h(y)\), comparing only edges with the same \(h\le R\) inside the vector but allowing different \(h\)'s between vectors. Their coordinates are bounded by \(2U,2V\), and their score projections under \((b,c)\) have absolute value \(O_f(NH_0R)\). For any two of these vectors \(d,d'\), the integer determinant \(\Delta=\det(d,d')\) satisfies
\[
  |c\Delta|\ll_f U NH_0R,\qquad |b\Delta|\ll_f V NH_0R .
\]
Thus if \(K\gg_f NH_0R\), every such determinant is zero. At least one vector is nonzero: there are \(\gg m_0\) short actual edges and only \(R\ll H_0/m_0=o(m_0)\) possible gaps; the fixed-gap cubic difference is strictly monotone, so a repeated gap gives distinct score differences. Hence all these difference vectors lie on one common primitive integer direction \(e=(e_1,e_2)\).

Put \(q_0=|b e_1+c e_2|>0\). This is a real integer score step, not a free marked prime or residue. It is nonzero by the monotonicity just used, and \(q_0\ll_f M^3\) because it divides at least one actual nonzero difference of two bounded scores \(d_h\). Write
\[
       \mathcal L=1+\min_{i:e_i\ne0}\frac{2U_i}{|e_i|},
            \qquad (U_1,U_2)=(U,V).
\]
Every line of direction \(e\) in the difference rectangle has at most \(\mathcal L\) coordinate steps and actual score diameter \(O(q_0\mathcal L)\). The same bounds hold for lines in the original box, and \(\mathcal L\ll S\). Also \(U_i/|e_i|\gg\mathcal L\) for every nonzero \(e_i\) after an absolute constant: a genuine nonzero vector parallel to \(e\) was observed in the box of differences, so \(U_i/|e_i|\ge1/2\).

## 2. Apply modular and physical restrictions to the same short-gap rows

For each used \(h\), the relevant actual score increments all lie in one arithmetic line of stride \(q_0\). Since \(d_h(x)=h Q_h(x)\), with the leading coefficient of the integer quadratic \(Q_h\) equal to the fixed \(3a_f\), its first roots satisfy one congruence \(Q_h(x)\equiv d_h(x_*)/h\pmod{q_h}\) where \(q_h=q_0/(q_0,h)\). Correctly reducing by \((q_0,h)\) is important; no unit condition on \(h\) or on the original \(b,c\) is needed.

Use the elementary full-lift square count: the solutions of \(z^2\equiv a\bmod q\) lie in at most \(4^{\omega(q)}\) classes modulo an integer \(q_*\ge\sqrt q\). At \(p^k\), a zero target imposes \(p^{\lceil k/2\rceil}\mid z\). A nonzero target requires even \(v_p(a)=2j<k\), and after factoring \(p^j\) each unit square root (at most two, or four at 2) gives one class modulo \(p^{k-j}\). Combine by CRT. Completing the square in \(Q_h(x)\) is safe even at ramified coefficient primes: its solutions inject into a fixed-affine \(z\)-interval of length \(O_f\) times the actual \(x\)-interval, satisfying the square congruence at modulus \(q_h\). This is only an upper, with no need to invert that affine change modulo \(q_h\).

If \(a_h\) counts the actual used short edges at gap \(h\), first apply this count to the whole interval of length \(H_0\), then to the **shorter interval occupied by this same \(h\) row**. The latter has length \(O_f(q_0\mathcal L/(Nh))\) by its score diameter and the lower derivative bound. Therefore both bounds hold:
\[
 a_h\ll L\left(1+\frac{H_0\sqrt{(q_0,h)}}{\sqrt{q_0}}\right),
 \qquad
 a_h\ll L\left(1+\frac{\sqrt{q_0}\mathcal L\sqrt{(q_0,h)}}{Nh}\right).
\]
The same real row is used in the second application; taking only the minimum of separate whole-interval modular and absolute-score bounds would be weaker.

For \(h\le R\),
\[
 \sum_h\sqrt{(q_0,h)}\ll L R,\qquad
 \sum_h\frac{\sqrt{(q_0,h)}}h\ll L
\]
by summing over divisors of \(q_0\) and using the harmonic bound. Since \(\sum_h a_h\gg m_0\) and \(LR=o(m_0)\) under the local size margin, we deduce
\[
       q_0\ll L(H_0/m_0)^4,\qquad
       \mathcal L\gg \frac{N m_0}{L\sqrt{q_0}}
                  \gg \frac{N m_0^3}{L H_0^2}.                     \tag{2}
\]

## 3. One local direction controls the full real raw tail

To prove (1), assume all three terms on its right are smaller than \(m/L\), with enough subpower slack relative to the losses in (2). Otherwise (1) holds already. Let
\[
                         H_0=\min\{H,\ c_f K m/(NH)\}
\]
where \(c_f>0\) is sufficiently small. In the unsaturated case \(H_0\gg L H^2/m^2\ge L/4\), since the tilt assumption is \(K\gg L N(H/m)^3\). Split the original raw interval into at most \(O(H/H_0)\) intervals of length at most \(H_0\), and choose one with \(m_0\gg mH_0/H\) true inputs. It satisfies \(m_0^2\gg L H_0\) in both the unsaturated case and the saturated case \(H_0=H\), and its \(R\ll H/m\) makes the above common-direction threshold valid. Thus (2) gives a real \(e,q_0,\mathcal L\) from that one cluster. In particular \(q_0\ll L(H/m)^4\).

Now return to **all** original \(m\) inputs. By symmetry assume \(K=|c|/U\). We have \(q_0=o(K)\) and \(q_0H/K=o(m)\): these follow from \(K\gg L N(H/m)^3\), \(m^2\gg LH\) and \(N\ge H\). Thus \(e_1\ne0\) (otherwise \(q_0=|c|\ge K\)). The exact global integer transverse coordinate \(\beta=e_1v-e_2u\) satisfies
\[
    e_1(f(x)-a_0)=c\beta+(b e_1+c e_2)u .
\]
The original score range is \(O_f(N^2H)\), so there are at most \(O_f(1+N^2H/(K\mathcal L))\) possible integer \(\beta\)'s occupied. At one fixed \(\beta\), the actual coordinates lie on a line in direction \(e\). Exact cubic scores there form a rank-one integer progression of length \(O(\mathcal L)\); the [uniform rank-one cubic theorem](../checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) pays at most \(L\mathcal L^{1/3}\) actual roots. The *same* \(\beta\)-line lies in a real score interval of length \(O(q_0\mathcal L)\), so by \(|f'(x)|\asymp_f N^2\) it also contains at most \(O_f(1+q_0\mathcal L/N^2)\) actual roots. Using the rank-one bound to absorb the single-line term and the derivative bound for the other term yields
\[
 m\ll L S^{1/3}+
       O_f\left(\frac{N^2H}{K\mathcal L}+\frac{q_0H}{K}\right)
   \quad\Longrightarrow\quad
                 m\ll_f\frac{N^2H}{K\mathcal L}.
\]
This step does not assume that any other local cluster has the same direction for its same-gap differences. We only export the one genuine small projected direction via the exact score equation.

If \(H_0=H\), (2) yields \(\mathcal L\gg N m^3/(L H^2)\). Thus \(m^4 K\ll L N H^3\), whereas saturation had \(K\gg_f NH^2/m\). This would force \(m^3\ll L H\), contradicting the size assumption. If \(H_0<H\), (2) gives
\[
 \mathcal L\gg \frac{Nm^3 H_0}{L H^3}
             \gg_f \frac{K m^4}{L H^4}.
\]
The global count implies \(m^5 K^2\ll L N^2 H^5\), hence \(K\ll L N(H/m)^{5/2}\), again contradicting the assumed \(K\gg L N(H/m)^3\). This proves (1), with an arbitrarily small final subpower factor (choose the intermediate losses sufficiently less than the result's \(\epsilon\)).

## 4. Genuine scope against the stronger prior upper

The [undilated raw-projection eighth bound](../checkpoints/original-cubic-eighth-raw-projection-slices.md) already gives
\[
   m\ll L(W|A-A|)^{1/4}\ll L(WH)^{1/4}.
\]
Indeed the original four-score sums have at most \(O(W)\) outputs, so \(T_8(A)\gg m^8/W\), while the cited proof gives \(T_8(A)\ll Lm^4|A-A|\). In particular near-constant raw density \(H\asymp m\) yields the desired bound **without** a tilt hypothesis, as does an actual small raw difference support here. The new receiver should be combined with this baseline and the \(W^{2/5}\) fixed-rank theorem.

There are nonetheless genuine parameter windows not settled by either baseline: for example on a balanced rank-two box with \(H\asymp N\asymp W^{1/2}\) and \(K\ge W\), (1) gives \(LW^{1/3}\) whereas the better baseline is \(LW^{3/8}\). With \(H\asymp N\asymp W^{3/5}\) and \(K\ge W^{7/5}\) it again gives \(LW^{1/3}\), against \(LW^{2/5}\) in the general case. More generally \(H\le W^{2/3}\) and \(K\gtrsim NH^3/W\) suffice for the sharp branch. These are conditions on the actual given coefficients, without an assertion that the solid band inverse supplies them. Coefficients may lie between the range for the elementary rank-one collapse and this high-tilt range; that is the main surviving case for this route.


### A coefficient-free far-tail subcase

Take \(H\) to be the exact span of the actual chosen roots, reducing the left endpoint if needed while keeping it comparable to \(N\); a singleton is trivial. Since the true cubic range on that tail is \(\asymp_f N^2H\) and is at most \(|b|U+|c|V\le2KW\), one has \(K\gg_f N^2H/W\). Therefore (1) implies, with no tilt hypothesis on the given coefficients,
\[
   m\ll_{f,\epsilon} M^\epsilon
      \max\{W^{1/3},\sqrt H,(W H^2/N)^{1/3}\}.
\]
In particular \(N\ge H^2\), \(H\le W^{2/3}\) give the sharp bound. For example \(H\asymp W^{1/2}\), \(N\ge W\) is not covered by the earlier \(W^{3/8}\) baseline, and \(H\asymp W^{3/5}\), \(N\ge W^{6/5}\) is not covered by the uniform \(W^{2/5}\) baseline. These are real high-offset, narrow raw windows; neither implication handles \(H\) comparable to \(N\) or the unconditioned arbitrary-height solid band.

## Independent GitHub regression

[Actions 48563916421](https://github.com/Su-long-ai/math/actions/runs/48563916421) passed on [f726412517419a9b79aaf5fcb22580eef72e6486](https://github.com/Su-long-ai/math/tree/f726412517419a9b79aaf5fcb22580eef72e6486). Its true nonpure cubic \(x^3-7x\) fixture has 282 actual roots, 281 true short adjacent edges, six different gap rows and 275 nonzero physical within-gap differences on the verified common direction \((2,3)\), with \(q_0=7\) and all six \(q_h\)'s nontrivial. Separately it checks 168 composite-modulus short-score/coset intersections on actual cubic gaps, with 5,393 total physical root hits including 30 singular target rows, and a genuine 17-line transverse \(\beta\) fixture. Finite tests verify the arithmetic mechanisms, not the asymptotic bound or realization of the open excess.
