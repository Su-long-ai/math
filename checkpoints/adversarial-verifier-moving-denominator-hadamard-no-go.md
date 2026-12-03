# Adversarial verifier — separate B09 numerator and denominator square-root bounds do not compose

**Audited theorem:** support-actual-b09-port-numerator-and-additive-denominator.md at b8b5d81f5b319290a27edb6d43a7f96fdab92992.  
**Status:** both component estimates survive. Any closure that multiplies or otherwise treats them as independent is false without a new joint theorem.

The actual port is
\[
\theta
=
\frac eG
\frac{(f(a)-f(x))[R_2(a,b)-qc_S]}{B},
\]
with the crossed denominator
\[
B=(a-x)R_2(b,y)-(b-y)R_2(a,x).
\]

The audited note proves two strong but different facts:

1. nontrivial Mellin characters of the full two-coordinate numerator have square-root-scale operator norm;
2. nonzero **additive** characters \(e_p(\lambda B)\) of the literal denominator have square-root-scale operator norm.

Neither statement is a theorem about the quotient \(\theta\).

There are two independent adversarial obstructions.

---

## 1. Additive control of \(B\) is not multiplicative control of \(B\)

Extend a nonprincipal multiplicative character \(\chi\) by \(\chi(0)=0\). Its additive Fourier expansion is
\[
\chi(z)
=
\frac1p
\sum_{\lambda\in\mathbf F_p}
\widehat\chi(\lambda)e_p(\lambda z).
\tag{1}
\]

For \(\lambda\ne0\),
\[
|\widehat\chi(\lambda)|=\sqrt p.
\tag{2}
\]

Suppose the only available operator information is
\[
\|E_\lambda\|_{\rm op}
=
\left\|
\bigl(e_p(\lambda B_{ij})\bigr)_{i,j}
\right\|_{\rm op}
\le Cp
\qquad(\lambda\ne0),
\tag{3}
\]
which is the natural square-root scale on a \(p^2\times p^2\) complete pair space.

Fourier inversion plus the triangle inequality gives only
\[
\begin{aligned}
\left\|
\bigl(\chi(B_{ij})\bigr)_{i,j}
\right\|_{\rm op}
&\le
\frac1p
\sum_{\lambda\ne0}
|\widehat\chi(\lambda)|\,\|E_\lambda\|_{\rm op}\\
&\ll
p^{3/2}.
\end{aligned}
\tag{4}
\]

Thus the uniform additive family (3) does **not** by itself recover a \(p\)-scale multiplicative denominator bound. One needs cancellation/orthogonality across the additive frequencies, not merely a pointwise bound for each one.

The actual quotient is harder still: the numerator and denominator depend on the same four roots.

---

## 2. Even two perfect square-root operator bounds do not multiply entrywise

There is a sharp finite-dimensional countermodel.

Let
\[
X=Y=\mathbf F_p^2
\]
and define the two-dimensional Fourier matrix
\[
H(x,y)=e_p(x\cdot y).
\tag{5}
\]

It satisfies
\[
HH^\ast=p^2I,
\]
so
\[
\boxed{\|H\|_{\rm op}=p.}
\tag{6}
\]

Its entrywise conjugate has the same norm:
\[
\boxed{\|\overline H\|_{\rm op}=p.}
\tag{7}
\]

But the entrywise product is
\[
H\odot\overline H=J,
\]
the all-ones \(p^2\times p^2\) matrix. Hence
\[
\boxed{
\|H\odot\overline H\|_{\rm op}=p^2.
}
\tag{8}
\]

So two kernels which each have *optimal square-root cancellation* can be perfectly correlated and lose the entire saving when combined on the same physical entries.

This refutes the abstract implication
\[
\|A\|_{\rm op},\|B\|_{\rm op}\ll p
\quad\Longrightarrow\quad
\|A\odot B\|_{\rm op}\ll p
\tag{9}
\]
on a \(p^2\)-state space.

No choice of normalization repairs (9): after dividing both component kernels by \(p\), each is a contraction, while their Hadamard product has norm one times the full trivial scale relative to the normalized entries.

---

## 3. Why this countermodel is relevant to the actual B09 port

The actual numerator and denominator are not independent matrices.

The exact crossed identity is
\[
B=(a-x)(b-y)\bigl(c(b,y)-c(a,x)\bigr),
\tag{10}
\]
while the numerator uses the source/target chords
\[
(x,y),\qquad(a,b).
\]

Thus both phases are deterministic functions of the same source-target quartet.

There is no probabilistic independence to prevent the analogue of
\[
B\text{-phase}\approx\overline{\text{numerator phase}}
\]
on a structured carrier.

The historical component bounds prove cancellation after summing one phase while ignoring the other. Conditioning on the denominator can select a set on which the numerator ceases to cancel; conditioning on the numerator can do the symmetric thing.

This is exactly the projection-order problem. A proof must twist by the **joint physical quotient phase first**, retain the original row weights and outer records, and only then take the operator norm/energy.

---

## 4. A legal joint target

The component theorems remain valuable if used as inputs to a genuinely joint statement.

A sufficient theorem would have the shape
\[
\boxed{
\left\|
\left(
w_{ij}\,
\chi\!\left(
\frac{N_{ij}}{B_{ij}}
\right)
\right)_{i,j}
\right\|_{\rm op}
\le
p^{1-\eta}
\cdot
(\text{correct weighted scale})
}
\tag{11}
\]
for the real numerator \(N\), the literal crossed denominator \(B\), and the **same** physical source/target records.

Equivalently one may prove an averaged joint fourth/Schatten estimate, provided:

- the quotient character is the actual one-character B09 phase;
- no auxiliary second character is counted as independent;
- the original \(1/(N_gN_h)\) weights stay inside the coefficients;
- outer records are not identified;
- the additive/multiplicative projection order matches the scalar source.

The Fourier-Hadamard model shows why a theorem weaker than this can remain compatible with total correlation.

---

## 5. Verifier verdict

**SURVIVES**

- the two-coordinate numerator Mellin bound;
- the additive denominator bound;
- the exact crossed denominator identity;
- short supplied denominator menus, when genuinely present.

**FALSE SHORTCUTS**

- multiply the two operator norms;
- convert the additive denominator estimate to a multiplicative denominator estimate at no cost;
- treat numerator and denominator cancellation as independent because both are square-root-scale;
- freeze \(B\) or a crossed chord at no projection price;
- swap the two physical outer leaves to make numerator and denominator independent.

**OPEN / highest-value successor**

Prove a joint moving-denominator operator or a structural inverse saying that near-correlation of the two component phases forces an already-paid carrier.

The separate estimates are strong local inputs, but no scalar closure follows from them alone.
