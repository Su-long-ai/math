# A full two-root swap at the native prime: the one-third threshold

**PROVED receiver, unrestricted scalar theorem OPEN.** This integrates
[the translate-incidence argument](../notes/support-astra63-sharp-translates-and-native-swap.md)
of analytic_upper (branch commit 07697854) with the independent
atom cleanup of adversarial_endpoint. That note proves the new
translation-family estimate, not a claim about every bounded-degree
family. The finite-degree and separability restrictions there are
essential. The proof and CI here are within the scalar-cut research;
there was no third-party submission.

Write \(L=M^{o(1)}=n^{o(1)}\) in the fixed polynomial-height regime
\(M\le n^C\). Let \(A\subset[1,M]\cap\mathbb Z,\ |A|=n\),
\(f(x)=ax^3+bx^2+cx+e,\ a\ne0\), be as in the scalar question.
Take the **actual** \(P\in A^4\), with head \((P_1,P_2)\) and
tail \((P_3,P_4)\), and cells
\[
 i=(z,t),\qquad z=\sum_{j=1}^4 f(P_j)\in\mathbb Z,\qquad
 t=f(P_1)+f(P_2)\bmod p .
\]
Let \(m_i\) be their sizes and \(W_p=\sum_i m_i^2\). Denote the
unmarked sum of squares over exact \(z\) by \(T=T_8(A)\).
Normalize roots by \(x=3aP_1+b,\ x'=3aP_2+b\), and set
\(u=x+x'\), \(r=x-x'\); for another owner \(Q\) use \(y,y',v,s\).
Then \(g(x)=x^3+(9ac-3b^2)x=27a^2(f(P_1)-e)+9abc-2b^3\).
The corresponding level in the note is thus an invertible affine
change of \(t\) for all sufficiently large \(p\).

Assume \(T\ge n^{5+\delta}\) with fixed \(\delta>1/3\).
For almost every prime \(p\asymp n\) there is a \(c_\delta>0\)
such that, uniformly in arbitrary **cell-dependent**
\(h_i\in\mathbb F_p^\times\) and bounded complex coefficients
\(|a_i(P)|,|b_i(Q)|\le1\), one has
\[
 \left|\sum_i\sum_{P,Q\in i} a_i(P)b_i(Q)
          e_p\big(h_i\,3rs(u-v)\big)\right|
 \le L(T/p)n^{-c_\delta}.                                           \tag{1}
\]
Indeed
\[
 g(x-y')+g(x'-y)-g(x-y)-g(x'-y')=3rs(u-v);
\]
this tests the complete indicated block difference, not just
one of its two mixed terms. A common real displacement, e.g.
\(a_i(P)=e(dz)\), remains exactly the original one. The same statement
allows a sign on the **entire** tail in the definition of \(z\),
by the identical tail correlation bound. It is not a simultaneous
test on both blocks with a nonseparable residual phase.

Here are the native-ledger details. On every \(p\), Cauchy gives
\(W_p\ge T/p\); on almost every \(p\asymp n\), \(W_p\le LT/p\).
Indeed identical **integer** heads cost at most \(T_4^2\le Ln^4\)
and different heads pay one divisor count over the bank.
The bound \(T_4\le Ln^2\) follows by grouping nonzero
\(f(x)-f(y)\) according to \(x-y\) and applying the divisor bound
and the quadratic formula; score-zero differences have only \(O(n)\)
representations. Likewise
\(E_p(A)=\sum_j|A\cap(j+p\mathbb Z)|^2\le Ln\) on the same
typical bank. For any \(1/3<\rho<\min(1,\delta)\), the
[cap-free proof](../notes/support-astra63-sharp-translates-and-native-swap.md#full-native-ledger-without-a-global-cap-of-raw-lifts)
discards at most \(L(p^\rho n^4+n^2\sqrt{W_p})\) ordered matches using
**actual** raw-pair collisions within each exact \(z\). On the rest
apply the curve estimate of that note, normalized by the original
\(m_i\), gaining \(p^{-c_\rho}\) in each cell. Thus all three
errors are power-small relative to \(T/p\). The loss may be chosen
uniformly in the coefficients; they can be picked after the cells
are known. No uniform upper bound on the number of integer lifts
of an individual residue is assumed.

One consequence, for any chosen target values \(b_i\) of the swap,
is that their total unsigned count is at most
\(W_p/p+L(T/p)n^{-c_\delta}\) by Fourier inversion. By summation
this also prices smaller-than-the-saving lists of values per cell.
The reverse direction, forcing the existence of a nonzero frequency
or small menu from the excess, does not follow. Neither the
near-sixth nor the general \(n^{5+\delta}\) upper is proved here.

The [finite checks](../experiments/check_astra63_curve_translates.py)
distinguish two actual fifth-scale original ledgers, including the
complete head-alias square, from abstract field tests. They check
identities and inequalities, not the asymptotic exponent.
