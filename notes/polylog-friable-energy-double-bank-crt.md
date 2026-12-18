# A two-bank CRT reduction with true short quotients

18 December 2026 UTC. **Exact full-count reduction; the term with
three nonzero difference energies remains open.** This does not
bound S01. In contrast to an estimate which keeps only a congruence
in the two long stocks, the physical short quotients and the actual
integer carry remain in the argument.

Freeze \(y\le C_0(\log V)^{3/2}\) and an actual palette \(B\) as
in the [cross-coprime reduction](polylog-friable-energy-cross-coprime-reduction.md).
At true height \(Z\) write \(A(Z)\) for this stock, \(N_Z=|A(Z)|\),
\(r_Z(h)\) for its ordered difference count, and
\[
        D_Z(d)=\sum_{k\ne0}r_Z(dk)^2 .
\]
For polynomial heights \(\ll V\), the notation \(H^{o(1)}\)
includes all uniform subpower factors in \(V\), with \(H\) between
fixed positive powers of \(V\). Use the fixed envelope
\[
 K=\sup_{1\le U\le V} U^{-\beta}E(U),\qquad
 {\cal E}_H=KH^\beta,\qquad \beta<3/4\ \hbox{close to }3/4.
\]

## 1. Exact CRT and the two true short quotients

For a strict cross-coprime word write its exact equation as
\(x-z=x'-z'\). Choose actual smooth divisors \(q\mid x\),
\(p\mid z\) with \(q\in[Q,yQ]\), \(p\in[P,yP]\).
For roots at least a small fixed power of \(H\) larger than
\(P,Q\), such choices exist by a greedy prime-factor prefix.
The discarded short slots are bounded by the ordinary mixed
\(L^4\) inequality: a slot of height \(H^{1-\eta}\) contributes
at most \({\cal E}_H H^{-\eta\beta/4}\). The original two
shores have disjoint prime support, so \((p,q)=1\).
An overlapping positive cover by all genuine label pairs suffices;
no choice probability or loss for uniqueness is needed.

Fix those \(p,q\), let \(m=pq\), and write \(x=qa,\ z=pb\),
\(u=x',\ v=z'\), so
\[
                qa-pb=u-v,\qquad a\le H/q,\quad b\le H/p .
\]
For a *positive upper bound before any Fourier step*, we can
allow all \(a\in A(H/q),b\in A(H/p),u,v\in A(H)\). In
particular no inequality between absolute Fourier sums on enlarged
and smaller inventories is assumed.

Write \(a=p i+\alpha,\ b=q j+\gamma,\ u=m l+\mu,\
v=m n+\nu\), with the four residues in their actual standard
ranges. The map
\((\alpha\bmod p,\gamma\bmod q)\mapsto r=q\alpha-p\gamma\bmod m\)
is a CRT bijection on the full residue sets. On the left, let
\(q\alpha-p\gamma=r+m c_L\), \(0\le r<m\); on the right, for
\(\mu-\nu\equiv r\bmod m\) let \(\mu-\nu=r+m c_R\).
Both carries are actual integers in \(\{-1,0\}\).
The physical quotient equality is \(i-j+c_L=l-n+c_R\).

For any height and modulus set
\[
\begin{split}
 W_{Z,d}(t;\theta)&=\sum_{a\in A(Z),\,a\equiv t\bmod d}
                  e\bigl(\theta(a-t)/d\bigr),\\
 U_{Z,d}(\theta)&=\sum_{t\bmod d}|W_{Z,d}(t;\theta)|^2
       =N_Z+\sum_{k\ne0}r_Z(dk)e(k\theta).
\end{split}
\]
Use \(U_A=U_{H/q,p},\ U_B=U_{H/p,q},\ U_C=U_{H,m}\).
For each \(\theta\), the left coefficient vector indexed by
\(r\bmod m\) has squared norm \(U_AU_B\) by the bijection
and the unit-modulus carry factor \(e(\theta c_L)\).
The right coefficient vector sums the genuine \(u,v\) residue
products with factor \(e(\theta c_R)\). Each coordinate has
absolute value at most \(U_C\) by Cauchy over \(\mu,\nu\)
with \(\mu-\nu=r\), so its norm is at most \(\sqrt m\,U_C\).
The integral of the inner product counts exactly the physical
quotient equality, including the carries. It follows that the
fixed-mark count is at most
\[
\begin{split}
 \sqrt m\int_0^1 \sqrt{U_AU_B}\,U_C\,d\theta
 &\le \sqrt m\,(N_{H/q}^2+D_{H/q}(p))^{1/4}
              (N_{H/p}^2+D_{H/p}(q))^{1/4}\\
 &\qquad\qquad\qquad\cdot (N_H^2+D_H(pq))^{1/2}.            \tag{1}
\end{split}
\]
The last line is Hölder with exponents \(4,4,2\) and actual
circle orthogonality. In particular \(N_Z^2\) is the zero
frequency in \(\int U_{Z,d}^2\), not an estimate of a sum
of idealized short supports.

## 2. The seven terms with a physical diagonal pay

Sum (1) over the actual coprime \(p,q\) menu, with at most
\(H^{o(1)}(PQ)^{1/3}\) pairs. For the nonzero components,
\[
\begin{aligned}
 \sum_{p,q}D_{H/q}(p)&\ll H^{o(1)}{\cal E}_H Q^{1/3-\beta},\\
 \sum_{p,q}D_{H/p}(q)&\ll H^{o(1)}{\cal E}_H P^{1/3-\beta},\\
 \sum_{p,q}D_H(pq)&\ll H^{o(1)}{\cal E}_H.                   \tag{2}
\end{aligned}
\]
For the first line fix the genuine \(q\): each literal
nonzero short gap has divisor-many \(p\)'s. Then use the envelope
at \(H/q\) and the true smooth \(q\)-menu; the second line is
symmetric. For the last line both \(p,q\) divide a literal
nonzero physical gap, and there are at most divisor-many
ordered decompositions \(pq\). Zero has not been used in any
divisor estimate.

Take \(P=Q=H^{1/100}\). Split the three parentheses in (1)
subadditively. For a choice of nonzero components \(i,j,k\)
in the first, second, third factor respectively, all in
\(\{0,1\}\), apply Hölder on the true label pairs with
weights \(i/4,j/4,k/2\) and the remaining weight on the menu
size. At \(\beta=3/4\) the exponents, evaluated with
\({\cal E}_H=H^{3/4}\), are
\[
        \frac{17}{25}+\frac{19}{960}(i+j)+\frac{23}{600}k .
\]
This evaluates their *relative* exponents for any
\({\cal E}_H\ge H^\beta\): each term has a power of \({\cal E}_H\)
at most one, so setting \({\cal E}_H=H^\beta\) is the worst case
after division by \({\cal E}_H\). Every term with at least
one physical diagonal has exponent at most \(0.738125\),
strictly below \(3/4\). The margins persist for \(\beta<3/4\)
sufficiently close to \(3/4\). The sole nonzero component still
requiring a new estimate is
\[
 (PQ)^{1/2}\sum_{p,q}
        D_{H/q}(p)^{1/4}D_{H/p}(q)^{1/4}D_H(pq)^{1/2}.     \tag{3}
\]
Ordinary Hölder and (2) bound (3) by
\({\cal E}_H H^{o(1)}(PQ)^{7/12-\beta/4}\), which loses
\(H^{19/2400}\) at the sample exponents and \(\beta=3/4\).
These unconditional budget calculations do not establish
that this loss is sharp.

## 3. The same-difference alternative and the energy envelope

Cauchy with the actual nonnegative measure \(U_C\,d\theta\)
also bounds the first line of (1) by
\(\sqrt m\,(\int U_AU_C\int U_BU_C)^{1/2}\). Here, for example,
\[
       \int U_AU_C=N_{H/q}N_H+
            \sum_{k\ne0}r_{H/q}(pk)\,r_H(pqk).             \tag{4}
\]
Thus the two differences in (4) are the **same physical
nonzero** \(pqk\) after multiplication of the true short pair by
\(q\). This exactly retains a relation that separate absolute
factor estimates would discard. But (2) and Cauchy only
bound its sum over labels by
\(H^{o(1)}{\cal E}_H Q^{(1/3-\beta)/2}\) for the
nonzero part, and similarly with \(P\) on the other side.
After the outer \(\sqrt m\) these generic bounds lose the same
power \((PQ)^{7/12-\beta/4}\). A genuine improvement of the
matched difference estimate or of (3) would have to use further
joint arithmetic, not just recover the label from a divisor.

Finally, suppose (3) had a fixed relative power saving at all
polynomial heights. At \(H\ge V^\kappa\), the preceding short
slot trim and the proved seven terms would then give
\(C_\perp(H)\ll K H^\beta V^{-\delta_\kappa}\)
for some fixed \(\delta_\kappa>0\). The actual cutoff is
unchanged at all smaller heights \(H/g\). At \(H<V^\kappa\)
the elementary \(C_\perp(H)\le E(H)\le H^3\) bounds
\(C_\perp(H)H^{-\beta}\) by \(V^{(3-\beta)\kappa}\).
The [frozen supremum comparison (3)](polylog-friable-energy-cross-coprime-reduction.md#2-sum-the-real-bins-at-the-real-scaled-heights)
therefore gives
\[
 K\ll V^{o(1)}\left(1+V^{(3-\beta)\kappa}
                       +K V^{-\delta_\kappa}\right).
\]
That comparison already pays the genuine \(N^2\) terms
and the true smooth scaling weights \(g^{-\beta}\).
Absorb the last term, and choose fixed \(\kappa>0\)
with \(\beta+(3-\beta)\kappa<3/4\). This would prove the
original bound; in particular a subpower comparison could
not erase a strict saving. No scaled stock at \(H/g\) was
assumed to realize its own extremum. The saving in (3)
needed for this argument is not known.
