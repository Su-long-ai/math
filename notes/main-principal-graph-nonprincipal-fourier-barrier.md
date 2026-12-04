# Principal B09 graph to nonprincipal character energy: exact extremal formula and the uniform-holonomy barrier

**Status: PROVED exact Fourier extremal theorem and a sharp no-go for using the new principal KST bound by itself. Main scalar eighth remains OPEN.**

Main commit \`6abf800\` proves a strong new inverse theorem for the literal
parallel-ladder B09 principal graph.  On \(N\) distinct fixed-level physical
transitions, outside an exact bounded-degree exceptional carrier,

\[
m_{\rm prin}
\ll_P
M^{o(1)}
\left(
N^{3/2}n^{1/2}+N
\right).
\tag{1}
\]

The stated next step is to turn this principal-population information into
a lower bound for the nonprincipal literal B09 character transform.

There is an exact answer to how much one can obtain from the principal count
**alone**.

Let \(c_\eta\ge0\) be the physical weight carried by ladder pairs whose
literal B09 holonomy is

\[
\eta\in\mathbf F_p^\times.
\]

Put

\[
W=\sum_{\eta}c_\eta,
\qquad
P=c_1.
\]

For each multiplicative character \(\chi\), define

\[
F(\chi)
=
\sum_{\eta}c_\eta\chi(\eta).
\]

Then the normalized nonprincipal character energy is

\[
\mathcal E_{\rm np}
=
\frac1{p-1}
\sum_{\chi\ne1}|F(\chi)|^2.
\]

The exact extremal lower at fixed \((W,P)\) is

\[
\boxed{
\mathcal E_{\rm np}
\ge
\frac{\big((p-1)P-W\big)^2}
{(p-1)(p-2)}.
}
\tag{2}
\]

Equality is attainable when all nonprincipal holonomy classes have equal
mass.

Thus principal sparsity forces nonprincipal energy only when the principal
mass is known to stay away from the **uniform holonomy baseline**

\[
\boxed{
P_{\rm unif}=\frac{W}{p-1}.
}
\tag{3}
\]

The new KST upper does not, by itself, push the principal graph below that
baseline on the physical root-scale transition family.  In fact the
required inequality would force

\[
N\gg p^2n,
\tag{4}
\]

whereas a fixed exact transition level has only

\[
N\ll M^{o(1)}n^2
\tag{5}
\]

physical transitions.

At \(p\asymp n\), (4) asks for \(N\gg n^3\), outside the physical range.
Therefore the latest principal graph theorem is a genuine structural
advance, but **principal codegree alone cannot supply the missing
nonprincipal character lower**.

The only remaining ways to use it are to couple the principal graph with a
second physical coordinate (centered switch measure, holes, exact score
position, raw-state word, etc.) or to send the exceptional branch to its
exact characteristic-zero carrier.

---

## 1. Exact holonomy histogram

Work on any finite physical ladder-pair family on which the literal B09
holonomy

\[
\mathcal H(e,f)\in\mathbf F_p^\times
\]

is defined.

Allow arbitrary nonnegative physical pair weights \(w(e,f)\).  Set

\[
c_\eta
=
\sum_{\mathcal H(e,f)=\eta}
w(e,f).
\tag{6}
\]

No uniformity of the underlying transition weights is assumed.

The total pair mass is

\[
\boxed{
W=\sum_{\eta}c_\eta,
}
\tag{7}
\]

and the principal B09 mass is

\[
\boxed{
P=c_1.
}
\tag{8}
\]

For a genuine multiplicative character \(\chi\), define

\[
\boxed{
F(\chi)
=
\sum_{e,f}
w(e,f)\chi(\mathcal H(e,f))
=
\sum_\eta c_\eta\chi(\eta).
}
\tag{9}
\]

The principal character satisfies

\[
F(1)=W.
\tag{10}
\]

---

## 2. Exact nonprincipal Parseval identity

Multiplicative character orthogonality gives

\[
\frac1{p-1}
\sum_\chi
|F(\chi)|^2
=
\sum_{\eta}c_\eta^2.
\tag{11}
\]

Subtract the principal character:

\[
\boxed{
\mathcal E_{\rm np}
:=
\frac1{p-1}
\sum_{\chi\ne1}|F(\chi)|^2
=
\sum_\eta c_\eta^2
-
\frac{W^2}{p-1}.
}
\tag{12}
\]

This is the exact one-character energy which the principal-graph theorem
would have to force.

---

## 3. Minimize the nonprincipal energy at fixed total and principal mass

Fix \(W\) and \(P=c_1\).

Among the remaining \(p-2\) nonprincipal holonomy bins,

\[
\sum_{\eta\ne1}c_\eta=W-P.
\]

By Cauchy,

\[
\sum_{\eta\ne1}c_\eta^2
\ge
\frac{(W-P)^2}{p-2},
\tag{13}
\]

with equality exactly when

\[
c_\eta
=
\frac{W-P}{p-2}
\qquad(\eta\ne1).
\tag{14}
\]

Insert (13) into (12):

\[
\mathcal E_{\rm np}
\ge
P^2
+
\frac{(W-P)^2}{p-2}
-
\frac{W^2}{p-1}.
\]

A direct simplification gives

\[
\boxed{
\mathcal E_{\rm np}
\ge
\frac{\big((p-1)P-W\big)^2}
{(p-1)(p-2)}.
}
\tag{15}
\]

This lower is sharp.

Thus the entire principal-count-to-character problem is controlled by one
scalar discrepancy:

\[
\boxed{
\Delta_{\rm prin}
=
(p-1)P-W.
}
\tag{16}
\]

If

\[
P=\frac{W}{p-1},
\]

then a perfectly uniform holonomy histogram has

\[
\boxed{
\mathcal E_{\rm np}=0.
}
\tag{17}
\]

So neither “few principal pairs” nor “most pairs are nonprincipal” is
enough by itself.

---

## 4. Two useful quantitative forms

If for some \(\rho>0\)

\[
\left|
P-\frac{W}{p-1}
\right|
\ge
\rho W,
\tag{18}
\]

then (15) gives

\[
\boxed{
\mathcal E_{\rm np}
\gg
\rho^2 W^2.
}
\tag{19}
\]

More naturally, if

\[
\left|
P-\frac{W}{p-1}
\right|
\ge
\rho\frac{W}{p-1},
\tag{20}
\]

then

\[
\boxed{
\mathcal E_{\rm np}
\ge
\frac{\rho^2}{(p-1)(p-2)}
W^2
\asymp
\frac{\rho^2W^2}{p^2}.
}
\tag{21}
\]

Thus a fixed relative deviation from the **uniform principal density**
produces a \(p^{-2}\)-scale squared character energy.

This is the strongest universal consequence of knowing only \(W\) and \(P\).

---

## 5. Insert the new principal KST theorem

On the transition-distinct generic branch from main commit \`6abf800\`,
take unit pair weights for clarity.

Then

\[
W
=
N(N-1)
\asymp
N^2
\tag{22}
\]

after the already-paid root-disjoint thinning, while

\[
P=m_{\rm prin}.
\]

The principal KST theorem gives

\[
\boxed{
P
\ll_P
M^{o(1)}
N^{3/2}n^{1/2}
}
\tag{23}
\]

outside the exact exceptional-carrier branch.

For (23) alone to force

\[
P
<
\frac{W}{p-1},
\tag{24}
\]

one would need

\[
N^{3/2}n^{1/2}
\ll
\frac{N^2}{p}.
\]

Equivalently,

\[
\boxed{
N
\gg
p^2n.
}
\tag{25}
\]

This is the exact threshold at which the KST upper drops below the uniform
principal density.

---

## 6. The physical fixed-level transition family never reaches that threshold

A fixed-level transition has

\[
e=(a,b),
\qquad
d(b)-d(a)=D\ne0.
\]

Choose the first chord state \(a\).  There are at most \(n^2\) choices.

Once \(a\) is fixed,

\[
d(b)=d(a)+D
\]

is one fixed nonzero exact cubic-difference value.

The binary cubic-difference divisor theorem gives only

\[
M^{o(1)}
\]

physical chord states \(b\) with that exact difference.

Hence

\[
\boxed{
|\mathcal E_D|
\ll
M^{o(1)}n^2.
}
\tag{26}
\]

In particular every transition-distinct subset satisfies

\[
\boxed{
N\ll M^{o(1)}n^2.
}
\tag{27}
\]

On the root-scale B09 prime

\[
p\asymp n,
\]

the threshold (25) is

\[
N\gg n^3,
\]

which contradicts (27).

At the historical \(p\asymp n^2\) scale the gap is even larger.

Therefore:

\[
\boxed{
\text{the principal KST bound alone can never cross the uniform-holonomy
baseline in the physical fixed-level range.}
}
\tag{28}
\]

This is a normalization/quantifier obstruction, not a weakness in the KST
proof.

---

## 7. Exact countermodel to the shortcut

Take any total mass \(W\) and distribute it uniformly over all
\(p-1\) holonomy values:

\[
c_\eta=\frac{W}{p-1}.
\]

Then

\[
P=\frac{W}{p-1}
\]

is very sparse compared with \(W\) for large \(p\), but

\[
F(\chi)=0
\qquad
(\chi\ne1).
\]

Hence

\[
\boxed{
\mathcal E_{\rm np}=0.
}
\]

So the inference

\[
\text{principal graph sparse}
\Longrightarrow
\text{large nonprincipal B09 mode}
\]

is false without another physical input.

The model is only a holonomy-histogram obstruction; it is not asserted to be
realizable by the cubic ladder geometry.

---

## 8. What the new KST theorem does buy

Although it cannot by itself force a nonprincipal character, it removes one
large structural possibility.

If a centered/second-coordinate argument later proves that the holonomy
histogram is not nearly uniform, then (15) immediately converts that
deviation into genuine nonprincipal character energy.

Thus the remaining generic branch may be stated sharply:

\[
\boxed{
\begin{array}{l}
\text{either the B09 holonomy histogram is nearly uniform at principal
density }1/(p-1),\\[1mm]
\text{or the literal nonprincipal character energy is quantitatively large.}
\end{array}
}
\tag{29}
\]

And main commit \`6abf800\` gives the independent inverse:

\[
\boxed{
\text{super-KST principal population}
\Longrightarrow
\text{rich exact bounded-degree two-reference carrier}.
}
\tag{30}
\]

So only the **near-uniform generic holonomy branch** remains invisible to
principal counting.

---

## 9. Correct next theorem

The next useful theorem must distinguish the near-uniform histogram using a
second already-physical coordinate.

The strongest current candidates are:

1. the centered hard-level phase
   \[
   \psi_t(\alpha)
   =
   e(-\alpha t)-m_t
   \]
   under the exact switch measure \(d\mu=|S|^4\,d\alpha/R_0\);

2. the two full-support holes on the parallel private ladder;

3. the exact initial score / score displacement \(\Delta\);

4. the full raw-state increment word inherited from the A2 chain;

5. the eight-gap divisor separation already present on parallel startups.

A successful statement should have the form

\[
\boxed{
\text{holonomy nearly uniform}
+
\text{centered second physical coordinate}
\Longrightarrow
\text{strict mixed contraction or exact carrier}.
}
\tag{31}
\]

Another principal graph codegree theorem, by itself, cannot improve (28).

---

## 10. Verdict

**PROVED**

* exact nonprincipal energy identity (12);
* sharp fixed-\((W,P)\) lower (15);
* equality classification by uniform nonprincipal holonomy mass;
* exact KST-to-uniform threshold \(N\gg p^2n\);
* physical fixed-level cap \(N\ll M^{o(1)}n^2\);
* therefore principal KST alone is insufficient at root scale.

**LIVE FRONTIER**

The generic obstruction is now specifically

\[
\boxed{
\text{near-uniform literal B09 holonomy}
}
\]

on the centered high-support physical ladder.

This is the branch that must be coupled to the current centered switch
measure / holes / raw-state word.  The exact exceptional-carrier branch from
main is already separately exposed.
