# Crossed Gram with one genuinely lower conductor

2026-12-15 UTC · **Native local identities, not an upper bound for
the unrestricted smooth energy.** The same actual root values are
used throughout. This extends the
[deep crossed Gram](polylog-friable-energy-deep-signed-gram.md#1-exact-root-number-differences-at-every-depth)
to a physically relevant nonunit sector.

## 1. Opening the mixed Gauss factors

Let \(q=p^\ell\), \(q_a=q/p^r\) with \(1\le r<\ell\), and let the
first root be \(a=p^r a_0\), with \(a_0,b,c,d\) units at \(p\).
For a common unit additive numerator, the first factor really has
modulus \(q_a\); the other three have modulus \(q\).
Use \(\chi_1=\chi\) modulo \(q_a\), inflated to \(q\)
in the other characters, and the crossed invariants
\(\rho,\eta\) modulo \(q\), so that the three other characters
are \(\rho\bar\chi,\chi\bar\eta,\rho\eta\bar\chi\).

Normalize Gauss sums at each conductor by its own square root.
In the opened expression let their unit arguments be \(t_1\bmod
q_a\), \(t_2,t_3,t_4\bmod q\). Completing only the genuinely
shallow first \(\chi\) gives
\[
  t_1\equiv a_0(t_2/b)(t_3/c)/(t_4/d) \pmod{q_a}.
\]
Substitute \(t_2/b=u v,\ t_3/c=u w,\ t_4/d=u\).
The first Gauss phase \(e_{q_a}(t_1)\) becomes \(e_q(auvw)\)
without choosing an extra lift. Thus the completed crossed
kernel has the **same physical form**
\(F_x(v,w)=avw+bv-cw-d\), and the exact normalization
\[
 K^{(r)}_{\rho,\eta}(x)
  =\frac{\varphi(q)^3}{\sqrt{q_a}\,q^{3/2}}\,
       \mathbb E_{v,w\in U_q} \rho(v)\eta(w) R_q(F_x(v,w)).
                                                                    \tag{1}
\]
Both remaining axes are full. Relative to the all-unit crossed
Gram their average inner product is multiplied by \(q/q_a=p^r\).
The joint word mean over these two axes is
\[
  \mu(q,r) R_q(a+b-c-d),\qquad
  \mu(q,r)=\frac{\varphi(q)}{\sqrt{q_a}\,q^{3/2}}.                  \tag{2}
\]
This is also recovered directly by the mixed prefactors in
multiplicative expansion of the original additive factors.

The two-form lift count applies since \(\partial_wF_x=av-c\)
is a unit on every base solution. In particular, with \(N_k\)
counting the valid common unit points projected to the \(v\)
coordinate at level \(p^k\),
\[
 \mathbb E_{\rho,\eta}K^{(r)}(x)\overline{K^{(r)}(y)}
              =p^r(N_\ell-N_{\ell-1})/p^{2\ell}.                 \tag{3}
\]
This uses the actual two words at the same \(q\), not
independently chosen congruence lifts.

## 2. Same three unit roots and a genuine native replacement

If the second word has the same \(b,c,d\) and first root
\(a'=p^r a_0'\) in the same layer, the difference of the two
forms is exactly \((a'-a)vw\). At level \(p^k\), there are
\((p-2)p^{k-1}\) possible \(v\)'s for the first form, because
\(v=d/b\bmod p\) is the only excluded unit class.
All these give common roots if \(p^k\mid a'-a\) and none
otherwise. Thus (3) is exactly
\[
 (p-2)(p-1)p^{r-\ell-2}\,R_q(a'-a).                              \tag{4}
\]
In particular, if \(p^r=p,\ \ell=2\), a native squarefree
actual cofactor \(u\) can be used simultaneously at every
\(p\mid u\). For roots \(ua_0,ua_0'\) both in the valuation-one
layer at every such prime, CRT turns (4) into its self-norm
constant times \(R_u(a_0'-a_0)\). Negative lift responses
are genuine: if the cofactors differ modulo \(p\) the
local covariance is negative with magnitude exactly
\(1/(p-1)\) of the identical-root coefficient.

For example, in a private primitive word take an actual
squarefree factor \(u\) in the first root. Replacing just one
other top prime \(p_0\) of that root by \(p_1\) gives
\(a'-a=u v(p_1-p_0)\) with \(v\) supported on its other
private primes. At primes of \(u\) not shared by \(p_1\)
the valuation is one except those dividing \(p_1-p_0\).
If all primes of \(u\) exceed \((\log T)^{6/5}\)
and \(p_i\le(\log T)^{3/2}\), that short difference reaches
at most one of these private primes. So the signed
replacement can be simultaneous at the true large native
modulus \(u^2\). This is a real nonzero shift of the integer
word, not a compensating translation of the original
equality into the same physical shell. The number of single
prime replacements is only subpower, and no estimate on the
whole shifted inventory follows from this example.

## 3. Distinct unit triples on the first square level

At \(q=p^2\) both base forms are lines, since both first
roots are multiples of \(p\). Independent base gradients
give zero signed lift covariance, and distinct parallel
base lines have no common roots. So only projectivity of the
three unit coefficients \((b,c,d)\) and \((b',c',d')\) modulo
\(p\) can contribute. With a unit scale \(\lambda\) of the
second base line, put
\[
 A_*=(a'-\lambda a)/p,\quad B_*=(b'-\lambda b)/p,\quad
 C_*=(c'-\lambda c)/p,\quad D_*=(d'-\lambda d)/p.
\]
The genuine offset on the common line
\(w=(bv-d)/c\bmod p\) is
\(
   A_*v w+B_* v-C_* w-D_*
\).
Let \(J\) count its zeros at the \(p-2\) allowed \(v\)'s.
Then (3) is exactly
\[
                   \frac{pJ-(p-2)}{p^3}.                         \tag{5}
\]
A nonidentically-zero offset has \(J\le2\). If the actual
shifts of both words are zero, then \(v=w=1\) is one of
its zeros; if the offset is linear and nonconstant, this is
the unique allowed zero and the signed numerator in (5)
is exactly \(2\). Thus the same native amplitude gate can
separate a low-tax linear sector from the generic quadratic
one. In the generic quadratic sector, the base projectivity
is still a real constraint on the same original roots, not
a license to use independent moduli or cancel the trivial
positive mean. These mixed identities do not give the
necessary estimate on the uncompleted weighted kernel.


## 4. Two opposite shallow roots: exact one-digit read

For \(q=p^2\) and \(a=pA,c=pC\) with \(A,C,b,d\) units, take
\(\alpha,\gamma\bmod p\) on the two shallow opposite slots.
Write the full character at \(b\) as \(\beta_k\xi\), where
\(k\ne0\bmod p\) is its top read and \(\xi\) is shallow.
The full character at \(d\) is then
\(\beta_k\xi\widetilde{\alpha\overline\gamma}\).
Grouping the two full Gauss sums along the top subgroup shows
that their product is just
\(\overline{\alpha\overline\gamma(-k)}\); their original
unit Gauss phases cancel. Completing \(\xi\) first selects
\(b\equiv d\bmod p\), and its remaining full character factor
is \(e_p(k(d-b)/(pb))\). The two actual shallow Gauss
averages give \(p^{-1}e_p(-k(A-C)/d)\).
The multiplicative expansion prefactor
\(p q/(\varphi(p)^2\varphi(q)^2)\), together with the sizes
of the \((k,\xi,\alpha,\gamma)\) banks, cancels \(p^{-1}\).
Thus the exact physical result is
\[
  \mathbf1_{b\equiv d\ ({\rm mod}\ p)}
             \mathbb E_{k\in\mathbb F_p^\times}
                   e_p\!\left(-\frac{k(a+b-c-d)}{pd}\right)
          =R_q(a+b-c-d).
\]
All inverses in the top digit are computed modulo \(p\).
This is the natural pattern for a genuinely marked cross pair:
two opposite shallow roots at each prime of its bank, with
two opposite units. Notably, the full Gauss product does not
give an extra oscillatory saving once the shallow phases and
physical compensation are supplied. A cutoff dependent on
the actual Mellin amplitudes cannot be completed by this
unweighted change of variables.


## 5. Three actual unit masks at deep mixed conductor

This receiver handles a **given** actual shifted response,
not a supplier of its lower bound. Let \(u=T^{1-\sigma+o(1)}\)
be squarefree, \(q=u^m\) with fixed \(m\ge3\), and the literal
first root be \(uA\). Suppose the three genuine unit-slot
Mellin stocks at height \(T^{1+o(1)}\) each have normalized
weights bounded by \(T^{o(1)}/N\), \(N\ge T^{\alpha-o(1)}\).
Absolute values or arbitrary real phases on those weights
are allowed. On each unit-slot stock let \(C(\chi)\) be its
normalized actual Mellin coefficient, and take the actual
strong set \(S=\{\chi:|C(\chi)|>T^{-\vartheta}\}\).

The complete \(2m\)-th multiplicative moment counts pairs of
literal \(m\)-fold products congruent modulo \(q\).
Each residue contains at most \(T^{m\sigma+o(1)}\) literal
positive products of the needed height, and each such product
has subpower factorizations for fixed \(m\). Hence
\[
 \mathbb E_\chi |C(\chi)|^{2m}
       \ll T^{m\sigma+o(1)} N^{-m},\qquad
 |S|/\varphi(q)\ll T^{m(\sigma-\alpha+2\vartheta)+o(1)} .
\]
This is an actual finite modulus product-moment estimate, not
a harmonic support assumption.

Project the **literal** \(e_q(vb)\) of one actual unit root
onto this strong set, not the coefficient of a second copy
of its root stock. Its Fourier amplitudes are at most
\(\sqrt q/\varphi(q)\). Hausdorff–Young with exponent three
therefore gives this projection \(L^3\) norm at most
\(q^{1/6+o(1)}(|S|/\varphi(q))^{2/3}\), which at
\(\alpha=1/3\) is a fixed power small if
\(\vartheta<1/24-3\sigma/8\).
For a physical word use the complementary weak projection
on each of the three unit literal factors and leave the
first nonunit literal phase unmasked. Expanding this product,
Hölder in the same unit numerator gives a fixed power small
error, as each of the three unit factors uses \(L^3\) and
the first factor has modulus one. Thus the resulting
actual word response equals \(R_q(H)+O(T^{-c})\).
For exact \(H=0\) this preserves the positive response.
For any genuine macro replacement with
\(H=u(A-D_0)\ne0,\ 0<|A-D_0|\ll T^\sigma\ll u\), the
Ramanujan main term is exactly zero:
\(q/\operatorname{rad}(q)=u^{m-1}\nmid H\).
It is not necessary to assume exact valuation one at
every prime of \(u\) for this last step.

There is no analogous gain from this calculation for four
unit masks: the corresponding Hölder uses \(L^4\),
which reaches the critical exponent instead. Here there
is a real mixed-conductor margin on the same actual words.
The missing step is still a lower bound transferring
unrestricted original excess into the suppressed, genuinely
shifted weak response.
