# C02 checkpoint — inert-prime affine pair lines in one score row are only the zero-sum anti-diagonal

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED affine-carrier exclusion on every live nonexceptional native score row. Scalar eighth remains OPEN.

The canonical dual-prime frontier now works inside a root-private synchronized
strip on two fixed \(p\)-score rows.  The old A08 critical affine taxicab
family is the sharp linear fixed-level obstruction in the one-prime problem,
so the first adversarial question is whether that affine mechanism can also
produce a canonical heavy strip.

It cannot, except on the unique binary zero-sum score row.

After the standard affine depression write
\[
P_\kappa(X)=X^3+\kappa X
\]
over a good prime
\[
p>3,\qquad p\equiv2\pmod3.
\]
Let
\[
U(r)=(A+ru,\;B+rv)
\]
be a nonconstant affine line of ordered pair states over \(\mathbf F_p\).

If
\[
P_\kappa(A+ru)+P_\kappa(B+rv)=C
\tag{1}
\]
for at least four distinct parameters \(r\in\mathbf F_p\), then necessarily
\[
\boxed{
v=-u,\qquad B=-A,\qquad C=0.
}
\tag{2}
\]

Thus the only nonconstant affine line contained in one cubic pair-score
plane is the anti-diagonal
\[
\boxed{
(X,Y)=(A+ru,-A-ru),
}
\tag{3}
\]
and it lies in the exceptional depressed pair-score row
\[
P_\kappa(X)+P_\kappa(Y)=0.
\]

Equivalently, for an arbitrary fixed integral cubic, after undoing the
depression there is one distinguished modular pair-score row
\[
C_{\rm exc}(p)
\]
and every nonconstant affine pair line containing four points of one score
row must lie in that row.

Consequences:

1. no A08-type affine one-parameter extremizer can occupy a live
   **nonexceptional** canonical \(p\)-row with four or more leaves;
2. forcing the A08 parameter step to be a multiple of \(p\) merely freezes
   the role residues and is destroyed by the canonical root-injective
   support;
3. any genuine curve-poor heavy strip cannot be explained by the known
   linear taxicab matching mechanism;
4. a rich characteristic-zero affine carrier, if it survives at a first
   prime at all, must specialize to the exceptional row and can be routed to
   the already-separated bounded singular-row ledger / main carrier
   payment.

This is a degree-one structural theorem only.  Higher-degree curve-poor
families remain the live obstruction.

---

## 1. Four points force a polynomial identity

Put
\[
F(r)
=
P_\kappa(A+ru)+P_\kappa(B+rv)-C.
\]
This is a polynomial of degree at most three in \(r\).

If (1) holds at four distinct parameters, then
\[
F\equiv0
\qquad\text{in }\mathbf F_p[r].
\tag{4}
\]

Its cubic coefficient is
\[
u^3+v^3.
\]
Hence
\[
u^3=-v^3.
\tag{5}
\]

Because \(p\equiv2\pmod3\), the cube map on
\(\mathbf F_p\) is bijective.  Therefore
\[
\boxed{v=-u.}
\tag{6}
\]

If \(u=0\), then \(v=0\) and the affine line is constant.  On the
nonconstant branch,
\[
u\ne0.
\]

---

## 2. The quadratic coefficient forces the anti-diagonal

The quadratic coefficient of \(F\) is
\[
3(Au^2+Bv^2).
\]
Using \(v=-u\),
\[
3u^2(A+B)=0.
\]
Since \(p>3\) and \(u\ne0\),
\[
\boxed{B=-A.}
\tag{7}
\]

The linear coefficient is then automatically zero:
\[
3A^2u+3B^2v+\kappa(u+v)
=
3A^2u-3A^2u+0.
\]

Finally the constant value is
\[
C
=
P_\kappa(A)+P_\kappa(-A)
=
0,
\]
because \(P_\kappa\) is odd.

This proves (2).

---

## 3. Original cubic form

For
\[
P(x)=ax^3+bx^2+cx+d,\qquad a\ne0,
\]
use the standard integer affine coordinate
\[
X=3ax+b.
\]

As already used in the C02 pair-score checkpoints, there are fixed constants
\(\kappa,\mu\) depending only on \(P\) such that
\[
27a^2\big(P(x)+P(y)\big)-2\mu
=
X^3+\kappa X+Y^3+\kappa Y.
\tag{8}
\]

At every good prime \(p\nmid6a\), a pair-score residue \(C\) therefore maps
bijectively to the depressed residue
\[
\Lambda(C)=27a^2C-2\mu.
\]

The unique exceptional row is
\[
\boxed{
\Lambda(C_{\rm exc})=0.
}
\tag{9}
\]

Applying Sections 1--2 in the \((X,Y)\)-coordinates proves:

\[
\boxed{
\begin{array}{c}
\text{nonconstant affine pair line}\\
+\ \ge4\text{ points in one score row}
\end{array}
\Longrightarrow
C=C_{\rm exc}(p).
}
\tag{10}
\]

No height argument is needed.

---

## 4. Why the original A08 affine obstruction does not make a canonical strip

The A08 taxicab line has
\[
X_i(r)=A_i+r v_i
\]
with four positive direction entries
\[
v=(289,78,2809,2808)
\]
and a constant nonzero four-root level.

On the original one-prime scale its physical root residues and active row
colours vary with \(r\), which is exactly why it produces a linear matching
obstruction.

One might try to force one fixed \(p\)-row by replacing \(r\) with \(pr\):
\[
X_i(r)=qA_i+pr\,v_i.
\tag{11}
\]
The exact taxicab level remains constant by the polar identities.

But modulo \(p\),
\[
X_i(r)\equiv qA_i
\]
is independent of \(r\) in every role.  Hence a root-injective canonical
\(p\)-support can retain only \(O(1)\) parameters from (11).

This is the concrete manifestation of (10): the usual affine taxicab
direction does not become a nonexceptional same-row strip merely by
rescaling its parameter.

---

## 5. Relation to the cross-prime carrier payment

Main's
\`notes/support-cross-prime-rich-carrier-incidence.md\`
already pays any fixed-degree characteristic-zero carrier once it occupies
the above-square-root portion of one true common-translate cell.

The present theorem is complementary:

- it explains why the known degree-one A08 extremizer cannot hide in the
  **curve-poor nonexceptional** canonical strip;
- it does not require the global cross-prime incidence theorem for the
  degree-one modular classification;
- it leaves higher-degree or genuinely nonalgebraic-looking synchronized
  strips as the only live strictness problem.

In particular, after the main carrier sector and the exceptional score row
are removed, a synchronized heavy strip has no nonconstant affine
pair-state component containing four of its upper pairs (and similarly for
its lower pairs).

---

## 6. Successor

The next structural threshold is degree two.

A useful next theorem would classify a conic in pair-state coordinates
\[
(X,Y)
\]
which contains a polynomial number of physical upper pairs in one
nonexceptional \(p\)-score row while their translated lower pairs remain in
the synchronized exact-\(h\) strip.

If every such conic is either:

- a bounded exceptional carrier paid by main; or
- has only \(O_P(1)\) points in the live row,

then the first genuinely curve-poor obstruction begins at degree at least
three.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
