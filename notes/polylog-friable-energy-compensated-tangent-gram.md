# Compensated one-shore tangent and its exact Gram floor

2026-12-16 UTC. These are local signed identities on actual words,
not a stronger global energy estimate. Notation follows the
[higher-depth context note](polylog-friable-energy-native-high-depth-context.md).

## 1. The highest uncommitted Fourier key reads the literal score

On the \(A\) shore write \(S=b+Ax\), \(h_0=Dy-Ax\),
\(r=c/h_0\), and \(v=x/y\), all with the true unit guards.
At a private \(p\mid A\) of squarefree mark \(A\), let
\(M=(A/p)/D\), \(F(v)=-p^{-1}\log(1-pMv)\).
On the stationary raw gate,
\[
 m=\lambda/(r+1)=\lambda h_0/b,\qquad
 \tau=mvF'(v)=\lambda(A/p)x/b \pmod{p^s}.
\]
In the upper additive transform use signs \(+kL,+kW,-kV\),
where \(V=L+U+W\). The three Gauss terms contribute
\(\lambda(b_k+B)^2/2+\nu(b_k+C)^2/2-m(-b_k+Y)^2/2\)
in the last free Fourier digit \(b_k\). Here \(B,C,Y\)
are the true root Fourier shifts, and \(m=\lambda+\nu\bmod p\).
The quadratic cancels; the linear term is
\(\lambda B+\nu C+mY\), to which the exterior key contributes
its true frame shift. Completing this digit imposes the next
digit of \(b-c-Dy+Ax=0\), already imposed by completion of
the original upper wild rate.

For two comparison rows on the same shore in a fixed compatible
raw context, \(b\equiv b'\pmod {p^s}\) and
\(x\equiv x'\pmod {p^{s-1}}\); the lower Gauss support has
already accounted for these. The difference of the left
Gaussian frequency shift is
\(\lambda(b-b')/(p^s b)\pmod p\); the difference of the
exterior shift is
\(\lambda(A/p)(x-x')/(p^{s-1}b)\pmod p\). Their sum is exactly
\[
                      \lambda(S-S')/(p^s b)\pmod p .
\]
On a true same-\(S\) block the key is coherent. It cannot also
be used as an independent extra digit of \(x\). This is a
statement about actual shore weights, not the operator norm
in a fixed, unweighted low context.

The same-shore compensation consumes exactly one digit, not
every digit. For fixed \(S\) put \(t=Ax/S\) and
\(L_p(w)=p^{-1}\log(w/[w\bmod p])\). Then
\[
 \Phi_S(x)=\lambda(L_p(S-Ax)-L_p(S))
                      +\lambda(A/p)x/(S-Ax)
           =(\lambda/p)\{\log(1-t)+t/(1-t)\}.
\]
For unit \(x\) its first nonzero digit is
\(p^{-1}\Phi_S(x)=\lambda(A/p)^2x^2/(2S^2)\bmod p\).
For two distinct unit \(x,x'\) in the same class mod \(p\), this
digit has unit divided difference, giving
\(v_p(\Phi_S(x)-\Phi_S(x'))=1+v_p(x-x')\).
It is not automatically read by the old highest Fourier key.

## 2. A deeper actual one-shore FIO

Let \(H=S-S'=p^s U\), and suppose \(p\ge5\).
At modulus \(p^{3s+1}\), an adaptive wild rate is allowed to
depend on true \(b\) in the phase \(b\log(b/(b-H))\), provided
it remains in the norm calculation. Remove the score-only gauge
\(S\log(S/(S-H))\). The exact surviving phase difference is
\[
 b\log\frac{b}{b-H}-S\log\frac{S}{S-H}
   \equiv p^{2s+1}\xi U^2\pmod {p^{3s+1}},
 \qquad \xi=\frac{(A/p)x}{2bS}\pmod {p^s}.
\]
The linear terms cancel, the cubic difference uses \(b\equiv S\bmod p\),
and all terms of degree \(j\ge 4\) have valuation at least
\(3s+1\); for \(j\ge4\), \(js-v_p(j)\ge3s+1\).
The fraction for \(\xi\) gives an invertible fractional linear
reading of \(x\bmod p^s\) on a fixed unit score \(S\).
Thus for actual high score digits \(u,v\) the true kernel is
\(K_{(u,\xi),v}=e_{p^s}(\ell\xi(u-v)^2)\).
For fixed unit \(\xi,\ell\), it has exact convolution norm
\(p^{s/2}\) for the input and output ℓ2 norms with
counting measure. Uniformly stacking an arbitrary set of unit
rows \(\xi\in\Xi\) before taking a norm gives
\((p^s|\Xi|)^{1/2}\), not another low-context enumeration.

Averaging primitive \(\ell\bmod p^s\) costs no new raw context.
The true factor weights are fixed in the real Fourier angle;
For two rows set \(d=v_p(\xi-\xi')<s,\ t=v_p(u-u')\).
The complete \(v\)-Gram is zero unless \(t\ge d\); then complete
the square. With \(s-d\) even its primitive average is
\(p^{(s+d)/2}\) if \(2t-d\ge s\) and zero otherwise. With
\(s-d\) odd it is
\(\left(\frac{\xi\xi'}p\right)p^{(s+d+1)/2}/(p-1)\)
if \(2t-d=s-1\) and zero otherwise. In fact, the completed
constant has valuation \(2t-d\); the even Gauss average is a
Ramanujan sum, and the odd one requires that degree-one Gauss
character. When \(\xi=\xi'\bmod p^s\), the complete value is
\(p^s\mathbf1_{u=u'}\). Real Fourier orthogonality on each
transformed shore fixes the same literal \(S\), so \(u=u'\);
the odd relative depths disappear.

At \(s=1\) this is exact \(p\) times the same-\(S\), same-\(\xi\)
diagonal. For \(q=AD\) the two independent unit rates can be
assigned to opposite shore transforms before taking Cauchy.
For fixed \(A,D\) this gives \(\sqrt{AD\,X_A X_D}\), with
\[
 X_A=|\mathcal B||\mathcal C_A|+
           \sum_{j\ne0}r_{\mathcal B}(A^2j)r_{\mathcal C_A}(Aj).
\]
Higher depth only changes the local norm/congruence; this
bound does not establish the desired global transfer.

## 3. A restricted joint mask has a literal coarse floor

For one prime at \(s=1\), restricted actual output \(V\subseteq
\mathbb F_p\) and fixed literal \(S,u\), the primitive average
Gram has diagonal \(|V|\) and off-diagonal
\((p\mathbf1_{u\in V}-|V|)/(p-1)\).
The same-\(S\) contribution \(|\sum_\xi a_\xi|^2\) persists
at essentially unit weight if \(u\in V\) and \(|V|\ll p\).

The exact result holds for any joint, not necessarily Cartesian,
output \(V\subseteq\prod_{p\mid q}\mathbb F_p\), \(q\)
squarefree, under independent primitive rates. Given \(u\), put
\(J(v)=\{p:v_p\ne u_p\}\). For \(v\) fixed the tensor Gram is
all-ones at \(p\notin J(v)\) and \((pI-\mathbf1\mathbf1^*)/(p-1)\)
at \(p\in J(v)\). Consequently the orthogonal product projections
have eigenvalues
\[
  q\,|\{v\in V:J(v)=J\}|\Big/\prod_{p\in J}(p-1).
\]
This formula applies to arbitrary complex array weights, with
zero padding for absent actual contexts. For \(J=\varnothing\)
and \(u\in V\), it includes exactly the original coarse
\(|\sum_\xi a_\xi|^2\). Thus constricting the real output mask
does not both keep literal equality and reduce its same-score
coherent floor. Nonempty \(J\) remain genuine signed sparse
oscillatory modes.

## 4. Global ledger

For \(A=T^\alpha,D=T^\beta\) up to subpower slack, actual
mark banks cost \(K_A\le T^{\alpha/3+o(1)}\),
\(K_D\le T^{\beta/3+o(1)}\). If the extremal smooth energy
envelope has exponent \(e\), the two nonzero true differences
in \(X_A\) allow divisor reuse on both sides:
\[
  \sum_A X_A\ll T^{o(1)}
                   (T^{2/3}+T^{e(1-\alpha/2)}).
\]
Indeed \(A^2\mid b-b'\), \(A\mid x-x'\) on these two
nonzero differences. Individual marked rows can be enlarged
into the corresponding true full smooth stocks and Cauchy
applied before summing the divisor-many repeated marks.
The signed fixed-pair norm, summed by Cauchy over actual
marks, therefore only gives the exponent
\[
 \frac{2}{3}(\alpha+\beta)+\frac12
   \left[\max\{2/3,e(1-\alpha/2)\}+
         \max\{2/3,e(1-\beta/2)\}\right].
\]
At \(e=3/4\) this is too high, even if the bank multiplicity
could be omitted entirely. A sparse restricted mask replaces
that loss by the coherent coarser same-score floor above;
this alone is also insufficient. A new relation on different
true words, or a non-principal transfer before the same-score
projection, is still required.
