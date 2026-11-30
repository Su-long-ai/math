# No integral affine chart at any genuinely ramified large prime

Consider a true mixed degree-nine affine reciprocal chart in the
[canonical normalization](even-degree-nine-linear-reciprocal-pure-axis.md)
with leading-difference scale set to \(d=1\). Its rational variables
are \(a,b,k,h,l,q,K\), with actual \(a b k\ne0\), true
\(K=1/(4d_{\rm old}^3)\), and genuine scoreclass
\(H_{\rm score}=k(a/b)^2\). For every prime \(p>3\),
\[
 \boxed{\quad
 (a,b,k,h,l,q,K)\in\mathbb Z_p^7
     \quad\Longrightarrow\quad
          v_p(H_{\rm score})\equiv0\pmod3 .\quad }
\]
No bound on the denominator primes of the chart is asserted.
In particular a chart integral at every prime \(p>3\) supporting
the true score cubeclass has that class in the fixed finite
menu represented by \(2^i3^j\), \(0\le i,j<3\). Those actual
scores cost \(O_\eta(M^\eta n^3)\) by the
[real binary cubeclass completion](even-degree-nine-linear-reciprocal-b-axis-closure.md).

Suppose to the contrary that the given prime \(p>3\) is ramified.
By [the unique integral reduction](even-degree-nine-linear-reciprocal-ramified-reduction.md)
the normalized variables reduce to
\[
             a=b=k=h=0,\qquad l=q=1,\qquad K=2 .
\]
Put \(L_1=l-1,\ Q_1=q-1,\ M_1=K-2\). Let \(m\ge1\) be
the least valuation among these seven deviations. The case
\(v_p(L_1)=m\) has been
[separately excluded at every \(p>3\)](even-degree-nine-linear-reciprocal-ramified-min-exclusion.md).
It remains to rule out \(v_p(L_1)>m\).

## 1. Exact transverse structure rather than a total-order error

As before let \(f_i\) be the coefficient residuals of the true
degree-nine factorization. The top three equations \(f_5=f_4=f_3=0\)
have unit Jacobian in \(a,Q_1,M_1\) at the displayed reduction.
Thus they give unique formal power series in \(b,L_1,h,k\)
in \(p\)-integral coefficients; the linear term of \(a\) is
\(-b+2L_1\). The admitted actual values are in the residue
neighborhood where these power series converge and are unique,
or equivalently may be compared to the formal solution to
each finite order using the same invertible Jacobian.

At \(b=L_1=0\), the exact formal solution is
\[
          a=0,\qquad Q_1=k,\qquad M_1=-h-3k+3k^2.
\]
Indeed in the auxiliary polynomial
\(R=x^3-3kx-h\) the square factor is \(R\), and the remaining
cubic is \((x+1)^3+K\); the indicated value makes the reciprocal
linear and gives the coefficient identities. This is an
auxiliary coefficient locus, not a genuine mixed field chart.
At every point of this two-variable formal locus, the Jacobian
determinant of the top three equations is
\(-36(h-k^2-1)(h-k^3-1)\). Implicitly differentiate in \(b,L_1\)
while fixing \(h,k\). The two transverse first derivatives of
each of \(f_2,f_1,f_0\) are **identically zero** on that locus:
if \(A\) is the top Jacobian in \(a,Q_1,M_1\), then
\(D_{\rm tr} f_{\rm lower}
 -(D_{a,Q_1,M_1} f_{\rm lower})A^{-1}D_{\rm tr}f_{\rm top}=0\)
as a rational identity, checked in the
[exact algebra regression](../experiments/even_degree_nine_linear_reciprocal_integral_normal_check.py).
Consequently, after the upper equations are solved, all lower
residuals lie in the formal ideal \((b,L_1)^2\); in particular
no pure \(h,k\) term or term linear in the two small transverse
coordinates can enter the following valuation comparison.

The exact quadratic jet of \(f_2\) is \(9b^2/4\); that of
\(f_1\) is zero. At \(b=0\) their cubic jets are
\(3L_1^2(h-3k)\) and \(9L_1^2h\), respectively. Thus write
\[
\begin{split}
 f_2&=b^2 U+b L_1 V+L_1^2\big(3(h-3k)+E_2\big),\\
 f_1&=b^2 U_1+b L_1 V_1+L_1^2\big(9h+E_1\big).
\end{split}
\]
Here \(U\) has constant term \(9/4\), \(V,U_1,V_1\)
have zero constant term, and \(E_i\in(L_1,h,k)^2\) are
the remainders of the pure \(b=0\) coefficients. Their polynomial
Taylor identities and the implicit transverse derivative
vanishing are both verified exactly in the linked script.
Also \(a=b A_b+L_1 A_\ell\), whose respective constant
coefficients are \(-1,2\), since \(a=0\) on the whole
auxiliary locus.

## 2. Eliminate all other minimum directions

The proven
[early jets](even-degree-nine-linear-reciprocal-ramified-jet-depth.md)
give \(v_p(b)\ge\lceil3m/2\rceil\) and
\(v_p(a+b-2L_1)\ge2m\). Thus \(a,b,L_1\) all have valuation
strictly larger than \(m\) in the remaining case. If \(h,k\)
both had larger valuation as well, the exact top formal
solution, whose \(Q_1,M_1\) have zero constant, would force
them both to have valuation \(>m\) too, a contradiction.
Therefore \(\min(v_p(h),v_p(k))=m\).

If \(L_1=0\) then the equation \(f_2=0\) is \(b^2 U=0\)
with \(U\) a \(p\)-adic unit, impossible since \(b\ne0\).
Otherwise, if \(v_p(b)\le v_p(L_1)\), the \(b^2U\) term is
uniquely lowest in \(f_2\); this is also impossible. Thus
\(v_p(b)>v_p(L_1)\), and the exact expression for \(a\)
gives \(v_p(a)=v_p(L_1)\). Set
\[
           s=v_p(b)-v_p(L_1)>0,\qquad r=v_p(k)\ge m .
\]
The field relation
\(a^2 k^2+a b h+k b^2=0\) gives
\(h=-k^2(a/b)-k(b/a)\). Its two terms have distinct
valuations, since equality would mean \(r=2s\) and hence
zero valuation of \(H_{\rm score}\). Thus
\[
                     v_p(h)=\min(2r-s,r+s).
\]

If \(v_p(h-3k)=m\), dividing \(f_2=0\) by \(L_1^2\)
shows the two possibly lowest valuations are \(2s\) and
\(m\). The other terms have valuations at least \(s+m\)
and \(2m\), so \(2s=m\). If \(r=m\), this is again
zero valuation of \(H_{\rm score}\); if \(r>m\), the
displayed field relation gives \(v_p(h)>m\), contradicting
\(\min(v_p(h),r)=m\).

If \(v_p(h-3k)>m\) then \(v_p(h)=v_p(k)=m\), since
\(p>3\). Divide \(f_1=0\) by \(L_1^2\).
Its \(9h\) has valuation exactly \(m\), while the three
remaining terms have valuations at least \(2m,s+m,2s+m\).
It is uniquely lowest, the final contradiction. This proves
the boxed integral exclusion without supplying any congruence
minimum beyond the genuine score ramification.
