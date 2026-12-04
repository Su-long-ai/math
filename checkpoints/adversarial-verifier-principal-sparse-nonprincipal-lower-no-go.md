# Adversarial verifier — sparse principal B09 holonomy does not imply a large nonprincipal character mode

**Audited main:** the new parallel-B09 principal graph codegree/KST inverse through
`b64441d9d6f911a4eedd1ed6a0e7b232b2e077a5`.

**Status:** the principal graph theorem survives. This note proves a sharp Fourier guardrail: even zero mass at principal holonomy (H=1) does not force a polynomially large individual nonprincipal multiplicative-character coefficient. The remaining mass may be uniformly distributed over all (H
e1).

So the new KST theorem is a genuine principal-population reduction / inverse, but it is not by itself a positive-to-nonprincipal lower.

---

## 1. Holonomy mass distribution

Let
[
G=mathbf F_p^	imes,
qquad
|G|=m=p-1.
]

Suppose a positive family of genuine ladder cells has nonnegative holonomy masses
[
W_zge0,
qquad
zin G,
]
with total
[
Omega=sum_{zin G}W_z.
	ag{1}
]

The principal B09 population is
[
W_1.
	ag{2}
]

For a multiplicative character (chiinwidehat G), put
[
S_chi=sum_zW_zchi(z).
	ag{3}
]

The trivial character satisfies
[
S_{mathbf1}=Omega.
]

Character Parseval gives
[
oxed{
sum_{chiinwidehat G}|S_chi|^2
=
msum_zW_z^2.
}
	ag{4}
]

Therefore
[
oxed{
sum_{chi
emathbf1}|S_chi|^2
=
msum_zW_z^2-Omega^2.
}
	ag{5}
]

---

## 2. Sharp lower bound from only the principal mass

Fix
[
a=W_1.
]

Among all nonnegative distributions with total mass (Omega) and fixed (W_1=a), the quantity
[
sum_zW_z^2
]
is minimized by spreading the remaining mass uniformly over the other (m-1) labels:
[
W_z=rac{Omega-a}{m-1}
qquad(z
e1).
]

Hence
[
sum_zW_z^2
ge
a^2+rac{(Omega-a)^2}{m-1}.
	ag{6}
]

Insert this into (5):
[
egin{aligned}
sum_{chi
emathbf1}|S_chi|^2
&ge
m a^2
+
rac{m}{m-1}(Omega-a)^2
-Omega^2\
&=
oxed{
rac{(ma-Omega)^2}{m-1}.
}
end{aligned}
	ag{7}
]

This is exact and sharp.

Thus the nonprincipal energy is forced only by the deviation of the principal mass from the **uniform expected mass**
[
Omega/m.
]

The relevant quantity is not “(W_1) is small” in absolute terms, but
[
oxed{
|W_1-Omega/m|.
}
	ag{8}
]

---

## 3. Countermodel with zero principal mass

Take
[
W_1=0
]
and distribute the entire mass uniformly over the nonidentity labels:
[
W_z=rac{Omega}{m-1}
qquad(z
e1).
	ag{9}
]

Then the principal population is literally zero.

For every nontrivial character,
[
sum_{z
e1}chi(z)=-1,
]
so
[
oxed{
S_chi
=
-rac{Omega}{m-1}.
}
	ag{10}
]

Hence
[
oxed{
|S_chi|
=
rac{Omega}{p-2}
}
	ag{11}
]
for **every** nonprincipal character.

The full nonprincipal energy is only
[
oxed{
sum_{chi
e1}|S_chi|^2
=
rac{Omega^2}{p-2}.
}
	ag{12}
]

Averaged over the (p-2) nonprincipal characters,
[
oxed{
mathbb E_{chi
e1}|S_chi|^2
=
rac{Omega^2}{(p-2)^2}.
}
	ag{13}
]

So even complete exclusion of principal holonomy can coexist with maximally diffuse nonprincipal spectrum.

---

## 4. What the KST principal bound actually gives

On the generic branch, main proves schematically
[
W_1
lesssim
arepsilon_{m prin},Omega
	ag{14}
]
after comparable-weight/dyadic placement, with
[
arepsilon_{m prin}
sim
sqrt{rac nK}
]
on a (K)-transition carrier, ignoring subpower factors.

Equation (7) then yields
[
sum_{chi
e1}|S_chi|^2
ge
rac{
(,mW_1-Omega,)^2
}{m-1}.
	ag{15}
]

But an **upper** bound on (W_1) does not control the distance from (Omega/m) in the useful direction unless the upper bound is itself below or otherwise separated from (Omega/m).

For the relevant large prime scales,
[
Omega/m
]
may be far smaller than the KST cap.

Therefore the KST theorem alone does not force any polynomial nonprincipal lower.

---

## 5. Even the strongest principal conclusion is insufficient

Suppose the principal inverse is strengthened all the way to
[
W_1=0.
]

The countermodel (9) still has
[
max_{chi
e1}|S_chi|
=
Omega/(p-2).
	ag{16}
]

Thus no theorem of the form
[
W_1ll Omega n^{-eta}
Longrightarrow
existschi
e1:
|S_chi|gg Omega n^{-eta'}
]
can hold purely by multiplicative Fourier algebra with (eta'<log_n p) at the relevant scale.

Extra concentration/collision information in the holonomy distribution is mandatory.

---

## 6. Correct ways to use the principal graph inverse

The new KST theorem remains valuable in three legal ways.

### A. Combine with a holonomy collision upper/lower

If physical geometry also proves
[
sum_zW_z^2
]
is large relative to the uniform floor, then Parseval gives real nonprincipal energy.

The principal graph theorem then separates the identity cell from that energy.

### B. Use the exact carrier alternative

A super-KST principal population forces a two-way dimension-2 exact B09 correspondence. That is an independent arithmetic inverse and can be attacked with the holes/eight-gap/private-prime structure.

### C. Retain another independent physical coordinate

A voltage/raw-state/row coordinate may refine the holonomy cells. If each refined cell has small support but the positive family is large, a joint transform can force nonprincipal energy without relying on principal sparsity alone.

---

## 7. Relation to the score-balanced trace

The score-balanced support theorem is an **upper** on a signed/character trace after correct placement.

It does not provide a lower on
[
sum_zW_z^2.
]

Likewise the centered scalar covariance identifies the correct signed scalar direction but does not itself make the B09 holonomy distribution nonuniform.

Thus the remaining lower/placement problem cannot be bypassed by saying:

[
	ext{most ladder pairs are nonprincipal}
Longrightarrow
	ext{large nonprincipal B09 character}.
]

That implication is false.

---

## 8. Verifier verdict

**SURVIVES**

- principal graph common-neighbour (O(n)) outside exact surfaces;
- KST bound for principal pair population;
- two-way exact correspondence inverse;
- exclusion of universal fixed-level principal degeneracy.

**FALSE SHORTCUT**

[
oxed{
W_1	ext{ small}
Longrightarrow
	ext{one large nonprincipal Mellin character}.
}
]

The sharp Fourier statement from principal mass alone is (7).

**LIVE**

Produce a genuine holonomy-collision / joint-coordinate energy theorem, or exploit the exact correspondence inverse. Principal sparsity by itself is not the missing signed lower.


---

## 9. Scope correction after main's modular principal-graph audit

The sharp Fourier no-go above does not require any exactification and remains valid.

However the principal KST input itself is now only conditional:

[
deg_{m phys}^{(2)}
ll_P |A_p|ho_p^4
]
outside a modular dimension-(ge2) component.

Only on a root-injective/subpower-lift carrier does this recover the (O(n)) codegree/KST scale.

Accordingly there are now **two independent gates** before a principal-population argument could influence the scalar proof:

1. the prime-scale/root-lift gate for the modular principal graph;
2. even after that gate, the Fourier baseline obstruction proved above.

Passing gate 1 does not pass gate 2.
