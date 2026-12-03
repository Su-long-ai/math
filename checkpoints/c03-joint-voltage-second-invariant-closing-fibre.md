# C03 checkpoint 42 — fixed graph pair plus the first two return invariants gives a constant B04 edge fibre

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED local closing theorem + joint-\((\mathcal H,\mathcal J)\) fixed-edge-book bound. Scalar eighth remains OPEN.

Checkpoint 41 introduces the first two nontrivial all-unity return coordinates:
\[
\mathcal H=\sum_i\varepsilon_iA_i,
\qquad
\mathcal J=\sum_i\varepsilon_iJ_i.
\]

This checkpoint proves that the pair is already strong enough for a **constant local closing fibre** without any multiplicative character.

For one live B04 edge, fix:

- the ordered graph pair \((D,C)\);
- the edge voltage coefficient
  \[
  A_e=\frac{9a_P^2t}{\alpha-1};
  \]
- the second edge invariant
  \[
  J_e
  =
  -A_e^2
  \frac{\alpha(\alpha-1+2L)}{\alpha-1}.
  \]

Then there are at most an absolute constant number of physical B04 edges. A crude algebraic bound is six shape values before endpoint-set restrictions.

Consequently, in a common-boundary four-edge word:

> three decorated physical edges + total \((\mathcal H,\mathcal J)\) leave only \(M^{o(1)}\) decorated fourth-edge completions.

Hence a power-large fixed-edge, fixed-\(\mathcal H\) return book cannot also concentrate on one fixed \(\mathcal J\)-value. Its mass must spread across polynomially many second-return values unless the atom cap/total mass is already too weak.

This is the positive structural use of the \(W^{-5}\) invariant.

## 1. Fix the graph pair

For one physical B04 edge
\[
e=(D,C,A,B),
\]
put
\[
r=C-D\ne0.
\]

The graph pair
\[
(D,C)
\]
is fixed, so \(D\) and \(r\) are fixed.

Use
\[
q=\alpha-1
=
\frac{A-B}{r}-1.
\]

The live B04 chart has
\[
\boxed{
q\ne0,-1
}
\tag{1}
\]
because \(\alpha\ne1,0\).

Then
\[
A-B=(q+1)r.
\]

Write
\[
B=D+Lr,
\qquad
A=D+(L+q+1)r.
\tag{2}
\]

## 2. Fixed edge voltage determines the exact level linearly in \(q\)

Let
\[
V:=A_e
\]
be the prescribed nonzero edge voltage coefficient.

By checkpoint 41,
\[
V
=
\frac{9a_P^2t}{q}.
\]

Thus
\[
\boxed{
t
=
\frac{Vq}{9a_P^2}.
}
\tag{3}
\]

Since the live exact level is nonzero and \(q\ne0\),
\[
V\ne0.
\]

So after fixing \(V\), the exact level is no longer an independent variable; it is linear in the shape direction \(q\).

## 3. Fixed second invariant determines \(L\) rationally from \(q\)

Fix
\[
J:=J_e.
\]

Put
\[
S=-\frac{J}{V^2}.
\tag{4}
\]

The edge invariant equation is
\[
S
=
\frac{(q+1)(q+2L)}{q}.
\]

Hence
\[
2L(q+1)
=
Sq-q(q+1),
\]
so
\[
\boxed{
L
=
\frac{q(S-q-1)}{2(q+1)}.
}
\tag{5}
\]

Thus fixed \((V,J)\) leaves only the single direction variable \(q\).

Once \(q\) is known, (5) fixes \(L\), and (2) fixes the two companion roots \(A,B\).

## 4. The exact cubic level leaves a bounded polynomial equation in \(q\)

Substitute (2), (3), (5) into
\[
P(A)-P(B)-P(C)+P(D)=t.
\tag{6}
\]

Define
\[
\boxed{
F_{D,r,V,S}(q)
=
P\!\left(D+(L(q)+q+1)r\right)
-
P\!\left(D+L(q)r\right)
-
P(D+r)+P(D)
-
\frac{Vq}{9a_P^2}.
}
\tag{7}
\]

Because
\[
L(q)
=
\frac{q(S-q-1)}{2(q+1)},
\]
clearing the denominator \((q+1)^3\) gives a polynomial
\[
\boxed{
\widetilde F_{D,r,V,S}(q)
=
(q+1)^3F_{D,r,V,S}(q)
}
\tag{8}
\]
of absolute degree at most six.

The only issue is to prove that it is not the zero polynomial.

## 5. Nonvanishing at infinity

As
\[
q\to\infty,
\]
equation (5) gives
\[
L(q)
=
-\frac q2+O(1).
\]

Therefore
\[
B
=
D-\frac{rq}{2}+O(1),
\]
while
\[
A
=
D+\frac{rq}{2}+O(1).
\]

For
\[
P(X)=a_PX^3+b_PX^2+c_PX+d_P,
\qquad
a_P\ne0,
\]
the cubic difference has leading behavior
\[
P(A)-P(B)
=
\frac{a_Pr^3}{4}q^3+O(q^2).
\tag{9}
\]

The fixed graph term
\[
-P(C)+P(D)
\]
is \(O(1)\), and the prescribed voltage level term
\[
-\frac{Vq}{9a_P^2}
\]
is only linear.

Hence
\[
\boxed{
F_{D,r,V,S}(q)
=
\frac{a_Pr^3}{4}q^3+O(q^2).
}
\tag{10}
\]

Since
\[
a_Pr\ne0,
\]
this rational function is not identically zero.

Equivalently,
\[
\widetilde F
\]
is a nonzero polynomial.

Therefore
\[
\boxed{
\#\{q:\widetilde F(q)=0\}
\le6.
}
\tag{11}
\]

The degree bound is crude; only absoluteness matters.

## 6. Constant physical edge fibre

For every root \(q\) of (8):

- \(L\) is uniquely fixed by (5);
- \(A,B\) are uniquely fixed by (2);
- \(t\) is uniquely fixed by (3).

Thus
\[
\boxed{
(D,C,V,J)
\Longrightarrow
O(1)
\text{ physical B04 crossed edges}.
}
\tag{12}
\]

A crude bound is six before rejecting nonphysical roots.

All existing generic support restrictions only thin this fibre.

## 7. Four-edge common-boundary closing theorem

Take one oriented common-boundary word
\[
\mathcal C=(e_1^{\varepsilon_1},e_2^{\varepsilon_2},e_3^{\varepsilon_3},e_4^{\varepsilon_4}).
\]

Fix three decorated physical edges
\[
e_1,e_2,e_3
\]
and prescribe the total return invariants
\[
\mathcal H=H,
\qquad
\mathcal J=J_{\rm tot}.
\]

Graph closure fixes the ordered graph pair
\[
(D_4,C_4)
\]
of the fourth edge.

The three fixed edges determine the prefix sums
\[
H_{\rm pre}
=
\sum_{i=1}^3\varepsilon_iA_i,
\]
\[
J_{\rm pre}
=
\sum_{i=1}^3\varepsilon_iJ_i.
\]

Hence the missing edge invariants are fixed:
\[
\boxed{
A_4
=
\varepsilon_4(H-H_{\rm pre}),
}
\tag{13}
\]
\[
\boxed{
J_4
=
\varepsilon_4(J_{\rm tot}-J_{\rm pre}).
}
\tag{14}
\]

On the live nonzero-level chart \(A_4\ne0\).

Equation (12) leaves only
\[
O(1)
\]
physical crossed-edge completions.

If a decorated edge also remembers its original two-port center/neighbor provenance, the fixed-native-level provenance theorem adds only
\[
M^{o(1)}
\]
original-record choices.

Therefore
\[
\boxed{
e_1,e_2,e_3,\ \mathcal H,\mathcal J
\Longrightarrow
M^{o(1)}
\text{ decorated }e_4.
}
\tag{15}
\]

## 8. Weighted joint-invariant fourth-word bound

Let decorated physical edges carry nonnegative weights
\[
0\le w(e)\le\beta,
\qquad
\sum_e w(e)=\mu.
\]

For fixed values
\[
(H,J_{\rm tot}),
\]
equation (15) gives
\[
\boxed{
\sum_{\substack{
(e_1,e_2,e_3,e_4)\text{ common-boundary}\\
\mathcal H=H,\ \mathcal J=J_{\rm tot}
}}
\prod_{i=1}^4w(e_i)
\le
M^{o(1)}\beta\mu^3.
}
\tag{16}
\]

Indeed choose the first three decorated edges freely; their total product mass is \(\mu^3\). The fourth edge has only \(M^{o(1)}\) possibilities and total weight at most \(M^{o(1)}\beta\).

No multiplicative B09 character is used.

## 9. Fixed-edge book corollary

Fix one decorated crossed edge
\[
e_*.
\]

For fixed \((H,J_{\rm tot})\), define the joint-invariant book load
\[
L_{H,J}(e_*)
=
\sum_{\substack{
\mathcal C\ni e_*\\
\mathcal H(\mathcal C)=H\\
\mathcal J(\mathcal C)=J
}}
\prod_{e\in\mathcal C}w(e).
\]

Choose two of the other three edges freely. Equation (15) fixes the last up to \(M^{o(1)}\).

Hence
\[
\boxed{
L_{H,J}(e_*)
\le
M^{o(1)}\,w(e_*)\,\beta\,\mu^2
\le
M^{o(1)}\beta^2\mu^2.
}
\tag{17}
\]

Therefore a power-large fixed-edge, fixed-\(H\) book cannot concentrate on one \(J\)-value.

It must spread over many second-return values.

This conclusion is purely physical and survives the earlier loss of the scalar B09 character under positive amplification.

## 10. What this does not yet prove

Equation (17) does not bound the whole fixed-\(H\) book after summing all \(J\).

The number/range of possible \(J\)-values may be polynomial.

There is no automatic Fourier projector in \(J\): it is a return-germ coefficient, not presently an exact group delta in the original scalar expression.

Thus checkpoint 42 is an **inverse-dispersion theorem**:

\[
\boxed{
\text{heavy fixed-}H\text{ book}
\Longrightarrow
\text{many distinct }J\text{ values}.
}
\]

One still needs a mechanism turning that \(J\)-dispersion into a contradiction or a path-code avoidance theorem.

## 11. Interface with B03/C06 avoidance

C03 checkpoint 40 and C06 prove that the augmented path code
\[
(X_2,t_1,t_2,t_3,D_1,Q_1,D_2,Q_2)
\]
has bounded full-path fibre.

Checkpoint 41 makes
\[
\mathcal J
\]
an algebraic function of that code.

Checkpoint 42 now proves that fixed \((H,J)\) closing fibres are bounded directly, so a heavy fixed-\(H\) book forces a polynomial menu of distinct algebraic \(J\)-levels.

C06's anchor-augmented B03 avoidance theorem can remove any pre-supplied subcritical menu of bounded-degree \(J\)-level hypersurfaces, provided the level polynomial is nonzero on the code variety.

The local shape nonconstancy from checkpoint 41 and the closing theorem here are the inputs for that nonidentity check.

## 12. Exact successor

Quantify the \(J\)-menu in the heavy fixed-\(H\) book.

Either:

1. the book mass is spread over at least \(n^{\sigma}\) distinct \(J\)-values, in which case choose a subcritical forbidden menu and use anchor-augmented B03 avoidance to retain paths outside every previously seen return value; or
2. a subpower \(J\)-menu carries power-large mass, contradicting (17) after the physical atom cap / total-mass ledger is inserted.

The next calculation is therefore exponent bookkeeping for
\[
\beta,\mu,L_H(e_*),
\]
not another local algebraic fibre theorem.

## 13. Verdict

**PROVED:** fixed graph pair + \((A_e,J_e)\) gives an absolute B04 edge fibre.

**PROVED:** three common-boundary edges + total \((\mathcal H,\mathcal J)\) give \(M^{o(1)}\) fourth-edge completions.

**PROVED:** a heavy fixed-\(H\) book must disperse in the second return invariant \(\mathcal J\).

**NEXT:** convert that forced \(\mathcal J\)-dispersion into the B03 augmented-code avoidance contradiction.
