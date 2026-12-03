# C06 checkpoint — fixed-boundary long B03 turn code has an absolute residue fibre

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED fixed-length residue decoder. Scalar eighth remains open.

B03 checkpoint 04 proves an exact-integer statement: for every fixed path
length \(k\ge3\), the signed edge levels together with the exact turn vector
\[
D_i=P(d_i)-P(c_{i+1}),\qquad 1\le i<k,
\]
determine a clean physical path up to \(M^{o(1)}\) integer lifts.

For the A05 common-boundary theta / B04 return-germ route one also needs a
finite-field algebraic decoder, because B03 hypersurface avoidance uses the
refined turn coordinates
\[
(D_i,Q_i),\qquad Q_i=P[d_i,c_{i+1}].
\]

This checkpoint proves the required fixed-length residue statement.

Let
\[
e_i=(X_{i-1},X_i,c_i,d_i),\qquad 1\le i\le k,
\]
be a clean length-\(k\) path on one prescribed signed exact-level pattern
\[
P(X_{i-1})-P(X_i)-P(c_i)+P(d_i)=t_i,
\qquad t_i\in\{\pm t\},\quad t\ne0.
\]

Assume the B03 p-unit turn chart for every internal turn.

Then, after fixing

- the two graph boundary roots \(X_0,X_k\);
- one internal graph anchor \(X_m\), \(1\le m\le k-1\);
- all signed levels \(t_i\);
- all refined turn codes
  \[
  (D_i,Q_i)_{i=1}^{k-1},
  \]

the full residue path has only
\[
\boxed{O_{k,P}(1)}
\]
realizations modulo \(p\).

A crude explicit bound is
\[
\boxed{
2^{k-1}3^k.
}
\]

Thus on a fixed A05 theta boundary, one internal anchor plus the complete
refined turn vector is a genuine finite algebraic path code.

---

## 1. Each refined turn has at most two residue realizations

For one turn
\[
(d_i,c_{i+1}),
\]
write
\[
D_i=P(d_i)-P(c_{i+1}),
\qquad
Q_i=P[d_i,c_{i+1}].
\]

On the p-unit chart
\[
D_iQ_i(d_i-c_{i+1})\ne0.
\]

B03 checkpoint 03 gives
\[
h_i=\frac{D_i}{Q_i}=d_i-c_{i+1}
\]
and then a genuine quadratic equation for one endpoint. Therefore
\[
\boxed{
(D_i,Q_i)
\Longrightarrow
\#\{(d_i,c_{i+1})\}\le2.
}
\tag{1}
\]

Because \(k\) is fixed, all \(k-1\) turn pairs have at most
\[
\boxed{
2^{k-1}
}
\tag{2}
\]
joint residue branches.

After one such branch is chosen, the companion coordinates
\[
d_1,\ldots,d_{k-1},
\qquad
c_2,\ldots,c_k
\]
are all fixed.

---

## 2. Every internal graph edge has a fixed cubic score

For
\[
2\le i\le k-1,
\]
both companions \(c_i,d_i\) are known on the chosen turn branch.

The edge equation gives
\[
P(X_{i-1})-P(X_i)
=
t_i+P(c_i)-P(d_i)
=:G_i.
\tag{3}
\]

Hence every internal graph edge carries one fixed score \(G_i\).

Fix one internal anchor
\[
X_m.
\]

Moving one step to the right, a known \(X_i\) gives
\[
P(X_{i+1})
=
P(X_i)-G_{i+1},
\]
a cubic equation in \(X_{i+1}\), hence at most three solutions.

Moving left is identical.

There are \(k-2\) internal graph edges among
\[
X_1,\ldots,X_{k-1}.
\]
Thus, starting from \(X_m\),
\[
\boxed{
\#\{(X_1,\ldots,X_{k-1})\}
\le
3^{k-2}.
}
\tag{4}
\]

Adjacency consistency and cleanliness only reduce this count.

---

## 3. Fixed graph boundary closes the two outer companion roots cubically

Now \(X_0\) and \(X_k\) are fixed by the common-boundary theta.

For the first edge, \(X_0,X_1,d_1\) are known, so
\[
P(c_1)
=
P(X_0)-P(X_1)+P(d_1)-t_1.
\tag{5}
\]
Since \(P\) is cubic,
\[
\boxed{\#\{c_1\}\le3.}
\tag{6}
\]

For the final edge, \(X_{k-1},X_k,c_k\) are known, so
\[
P(d_k)
=
t_k-P(X_{k-1})+P(X_k)+P(c_k).
\tag{7}
\]
Hence
\[
\boxed{\#\{d_k\}\le3.}
\tag{8}
\]

Multiplying (2), (4), (6), and (8),
\[
\boxed{
\#\{\text{full residue paths}\}
\le
2^{k-1}3^k.
}
\tag{9}
\]

This specializes at \(k=3\) to the earlier crude
\[
2^2\cdot3^3=108
\]
bound.

---

## 4. Consequence for any fixed-order B04 return invariant

Every B04 local switch map is a bounded-degree rational function of its four
physical edge roots on the retained denominator chart.

For fixed \(k\), the path composition and every fixed Laurent coefficient of
the return map are therefore bounded-degree rational functions of the full
path coordinates.

By (9), on a fixed common boundary and fixed internal anchor the projection
from physical path coordinates to the refined turn code
\[
\mathcal C_k
=
\bigl((D_i,Q_i)\bigr)_{i=1}^{k-1}
\]
has absolute finite residue fibres.

Therefore for any prescribed return invariant value \(\lambda\), the
condition
\[
J(\mathcal P)=\lambda
\]
may be eliminated branch-by-branch to a bounded-degree algebraic condition
in
\[
\boxed{
X_m,\ (D_i,Q_i)_{i=1}^{k-1}.
}
\tag{10}
\]

Taking the product/norm over the \(O_k(1)\) residue branches gives one
bounded-degree polynomial condition, unless the invariant is identically
\(\lambda\) on an entire physical code component.

This isolates the remaining algebraic issue exactly:

\[
\boxed{
\text{the only missing local theorem is nonconstancy on the retained
short-theta code component.}
}
\tag{11}
\]

There is no longer a polynomial companion-root or path-lift fibre hidden
behind the code.

---

## 5. Compatibility with the known finite-jet no-go

The support finite-jet obstruction says that in a superlinear graph with
degree exponent \(\gamma\), for any fixed jet order \(d\), one can force a
large flat-cycle packing once the **half-length**
\[
k>\frac{1+2d}{\gamma}.
\tag{12}
\]

A05's theta only requires
\[
k>\frac1\gamma.
\tag{13}
\]

Thus for the first nontrivial jet order \(d=1\), there is a genuine fixed
short-length window
\[
\boxed{
\frac1\gamma<k<\frac3\gamma
}
\tag{14}
\]
(up to choosing an integer with strict margins)
where the A05 common-boundary theta exists but the known flat-jet packing
theorem does not apply.

Equation (14) is **not** a nonflatness theorem. It only shows that the known
long-cycle no-go does not rule out proving nonconstancy on a suitably chosen
short theta.

For higher fixed jet order \(d\), the flat-cycle threshold is even farther
to the right.

---

## 6. Exact successor

Choose the shortest fixed \(k\) allowed by the A05 theta extraction, with
strict margin in (13).

On its common-boundary arms, use the code (10) and attack the first
all-unity B04 path voltage
\[
\mathcal V(\mathcal P)
=
\sum_{i=1}^k\varepsilon_i\frac{r_i}{h_i}.
\]

The next theorem must be one of:

1. **nonconstancy:** for every retained physical code component, the
   pullback of
   \[
   \mathcal V=\lambda
   \]
   is a nonzero bounded-degree condition for each fixed \(\lambda\); or
2. **classification:** every component on which \(\mathcal V\) is constant
   is one of the already-paid identity/multiplier/affine lanes.

Once this is proved, B03-style hypersurface avoidance can convert the
polynomial number of distinct exact turn vectors on the theta into
polynomially many genuine path-voltage/return values.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
