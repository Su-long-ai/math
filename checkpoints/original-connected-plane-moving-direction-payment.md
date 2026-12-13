# A connected moving-plane head on a true quadric is paid

**Supporting avoidance for supplied surfaces, not the scalar moment.**
At critical height \(M=n^{2+o(1)}\) assume a fixed positive excess
\(T=T_8\ge n^{5+\delta}\). In the supplied true-score surface problem,
a degree-two divisor with both a connected plane head and any
connected sextic heads is paid at a fixed power relative to \(T\).
The statement uses the actual true integer marks and the same
four-score dyad in both heads. It neither supplies a quadric from
the excess nor applies to quadrics all of whose heads have
connected sextic fibres.

We use the geometric setting of the
[bounded four-head reduction](original-bounded-four-head-surface-divisor.md)
and the
[connected and disconnected plane distinction](original-three-five-divisor-and-double-plane-payment.md).
Write \(g(u)=u^3+\kappa u\) in the signed monotone transformed
coordinates. Use the actual \(r_h=r_4(h)\) and \(T=\sum_h r_h^2\).
All pairs of raw coordinates may be assumed algebraically
independent on the chosen rational \(W_h\). A dependent pair
projects to a bounded-degree plane curve, giving \(O(n)\) true
pairs and the complementary binary divisor bound, hence \(Ln^5\).
The disconnected plane case has already been paid. With at least
one sextic head there are at most two connected plane heads,
because each has fixed-base order one and the sum of those
orders is at most the surface's divisor class \(d=2\).
The all-plane case is the preceding four-pencil result.

## 1. One fixed score dyad and a refined sextic palette

Select an actual dyad \(r_h\asymp R\) holding the substantial
marked stock; write \(Q_0=LT/R^2\) for an upper bound on its
number of labels, \(R\gtrsim T/(Ln^4)\), \(R\lesssim Ln^2\).
Throughout \(L\) absorbs dyadic, divisor and adjustable fixed
small-power losses. Let \(r_* = L M^{1/6}\).
For any head \(\ell\) with connected sextic generic fibre,
apart from the bounded geometric exceptional anchors, the
actual ternary curve is the unique quadric section, with its
projectively normalized ten coefficients recovered from its
rich marks. The integer point bound in dimension three gives
at most \(r_*\) true words on this curve. In the two-crossing
selection, a chosen rich curve has enough marks to enforce the
same \(r_*\) bound for the dyadic ambient ternary multiplicity,
allowing the usual \(L\) factor.

Let \(\Gamma(h)\) be **any** finite labelled invariant read from the
normalized ternary quadric coefficients that is constant along the
\(\ell\)-head coefficient chart of that \(h\). There may be very many
such labels. Set
\[
                         J=n^\epsilon\bigl(1+r_* n^6/(TR)\bigr),
 \tag{1}
\]
with fixed \(\epsilon>0\) small in \(\delta\); absorb smaller losses
in \(L\). Up to a power-small relative number of true marks, we
may keep only \(\ll LJ\) invariant values. To see this, call a
value light when its count of whole \(h\)-labels is at most
\(Q_0/J\). If light values retained substantial hit mass, rerun
the genuine sextic-head selection on that light stock with
the *same original* \(r_h\)-dyad. Denote its resulting parameters
by \(N,r,s\), as in the two-crossing proof: choose one actual
rich ternary curve per score \(K\), retaining
\(Nrs\gtrsim T/(LR)\), \(Nr\le n^3\), and \(r\le r_*\).
In the second coefficient crossing both vertices and labels
now split by \(\Gamma\). Its main term becomes
\[
 \sum_\Gamma N_\Gamma^{2/3}Q_\Gamma^{2/3}
 \le N^{2/3}\Big(\sum_\Gamma Q_\Gamma^2\Big)^{1/3}
 \le N^{2/3}Q_0^{2/3}J^{-1/3}.
\]
The earlier linear bounds are unchanged. The repeated-component
term is unchanged after Cauchy across \(\Gamma\): each repeated
physical coefficient chart has \(O(n^2)\) actual ternary words,
hence \(O(Ln^2/r)\) rich marked vertices. For this count use the
projection to two true raw slots of the incidence of the
coefficient chart, its quadric and the ternary cubic. Its image
has dimension at most two in \((K,y,z)\). A nonzero defining
relation stays nonzero under \(K=g(y)+g(z)+g(w)\), because the
omitted variable \(w\) is transcendental before evaluation.
Thus the raw grid bound gives \(O(n^2)\). The nonzero genuine
binary score difference between two distinct \(K\)'s still gives
the old pair codegree for \(h\)-labels.

Therefore substantial light mass would force
\[
         \frac{Ns^3}{Q_0^2}\ll L/J,
          \qquad
         \frac{Ns^3}{Q_0^2}\gtrsim \frac{TR}{Lr n^6}
                           \ge \frac{TR}{Lr_* n^6},
\]
a contradiction to (1) with small enough losses. Since there
are at most \(Q_0\) labels, the heavy values number at most \(LJ\).
The argument only drains the light true weights; it does not
assign overlaps to new or modular octets.

## 2. The particular constant invariant and the recovered anchor

Let \(x\) be a connected plane head. Its fixed-base multiplicity
one means that the degree-two defining form at infinity is
divisible by \(x\), because its divisor on the infinity cubic
surface contains the hyperplane section \(x=0\), and degree two
restrictions have zero kernel. In affine coordinates the surface
therefore has equation
\[
        x\sum_{m=1}^3 a_m y_m+\sum_{m=1}^3 b_m y_m
                                    +c x^2+d x+e=0.
 \tag{2}
\]
Coefficients can depend arbitrarily on the true score \(h\).
If the two triples \(a,b\) are proportional (also if \(a=0\)),
all plane directions at the head \(x\) are fixed for that \(h\).
Away from at most one zero-normal anchor, the intercept is a
rational function of \(x\) of bounded complexity. Apply the
[direction-split repaired receiver](original-signed-four-pencils.md#2-affine-hyperplanes-the-direction-separated-crossing):
the coefficient-plane chart is the image of this bounded-degree
relation under \(K=h-g(x)\). The repeated-chart relation is
nonzero by the algebraic independence of the ternary cubic
sum and a nonzero linear form in the three independent raw roots.
If only two entries are active use the same drawing with the
joint norm from [the mixed binary calculation, §4](../notes/support-astra63-separable-cubic-mixed-pencil.md).
If one entry is active there is
a paid pair dependence. A genuinely zero-normal anchor
contributes at most \(Ln\) words per true \(h\).

Otherwise choose a fixed pair \(j,k\) (split the finitely many
index patterns) satisfying \(a_jb_k-a_kb_j\ne0\), with the
remaining coordinate \(\ell\) a sextic head. This is always
possible. With just one plane head the other three are
sextic. With two connected plane heads \(x,y\), the infinity
form must be a scalar multiple of \(xy\), so \(a\) is supported
at \(y\). Pair independence forces at least one nonzero
\(b_j\) on the other two coordinates, and the unused one is
then a sextic head.

At a fixed true \(\ell\)-anchor \(u\), (2) reads
\[
       x(a_jy_j+a_ky_k)+b_jy_j+b_ky_k
                    +c x^2+(d+a_\ell u)x+(e+b_\ell u)=0.
\]
Thus the tuple
\[
                       \Gamma=(a_j,a_k,b_j,b_k)
 \tag{3}
\]
read with a common scaling, using the first nonzero among
\(a_j,a_k\) for normalization, does not change with \(u\).
It is visible in the actual sextic quadric coefficients:
the first two are quadratic coefficients and the last two are
linear. Apply §1 to (3) and now keep its \(LJ\) heavy values.

Rerun the actual ternary packing for the head \(x\) on the remaining
stock, still in the same original \(r_h\)-dyad. For each selected true
ternary score \(K\), the chosen actual plane occurs on at least \(s/L\)
heads while \(s\gtrsim T/(LRn^3)\) from \(Nrs\gtrsim T/(LR)\)
and \(Nr\le n^3\). A fixed selected plane gives the projective
normal ratio on slots \(j,k\). For each possible (3), it asks for
\[
                    [a_j x+b_j:a_k x+b_k]
\]
to equal that known ratio. The determinant assumption makes this
a genuine projective bijection, hence gives **at most one actual
integer \(x\)** for that \(\Gamma\), including the points where
one entry is zero. The two entries cannot vanish simultaneously.
Thus \(s\lesssim LJ\). This is impossible in the simultaneous
dyad since
\[
 \frac{J}{s}
 \ \lesssim\
 L n^\epsilon\left(\frac{Rn^3}{T}+\frac{r_* n^9}{T^2}\right)
 \ \le\
 n^{\epsilon+o(1)}
             \left(n^{-\delta}+n^{-2/3-2\delta}\right).
\]
All counts were actual anchors; agreeing ratios modulo a prime
were not used. In particular the cancellation of \(R\) in the
second term is essential: retaining one score dyad allows
every fixed \(\delta>0\) for this mixed-quadric stratum.
